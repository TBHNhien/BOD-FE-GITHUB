import { pickByLocale } from "@/i18n/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import {
  clearAuthCookies,
  clearRecentRefreshGrace,
  postBackendLogout,
  refreshBackendTokensDeduplicated,
  resolveAuthLocale,
  waitForInFlightRefresh,
} from "../_backend-auth";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const locale = resolveAuthLocale(cookieStore, request);
  let activeAccessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  let activeRefreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;
  let serverRevoked = false;

  try {
    if (activeRefreshToken) {
      const pendingTokens = await waitForInFlightRefresh(activeRefreshToken);
      if (pendingTokens) {
        activeAccessToken = pendingTokens.accessToken;
        activeRefreshToken = pendingTokens.refreshToken;
      }
    }

    if (activeAccessToken && activeRefreshToken) {
      const logoutStatus = await postBackendLogout(activeAccessToken, activeRefreshToken, locale);
      if (logoutStatus === "ok") {
        serverRevoked = true;
      } else if (logoutStatus === "unauthorized") {
        const refreshed = await refreshBackendTokensDeduplicated(activeRefreshToken, locale);
        if (refreshed.kind === "ok") {
          activeAccessToken = refreshed.tokens.accessToken;
          activeRefreshToken = refreshed.tokens.refreshToken;
          const retryLogout = await postBackendLogout(
            activeAccessToken,
            activeRefreshToken,
            locale,
          );
          serverRevoked = retryLogout === "ok";
        }
      }
    } else if (!activeAccessToken && activeRefreshToken) {
      const refreshed = await refreshBackendTokensDeduplicated(activeRefreshToken, locale);
      if (refreshed.kind === "ok") {
        const retryLogout = await postBackendLogout(
          refreshed.tokens.accessToken,
          refreshed.tokens.refreshToken,
          locale,
        );
        serverRevoked = retryLogout === "ok";
      }
    } else {
      serverRevoked = true;
    }
  } finally {
    clearRecentRefreshGrace(cookieStore.get(REFRESH_COOKIE_NAME)?.value);
    clearRecentRefreshGrace(activeRefreshToken);
    clearAuthCookies(cookieStore);
  }

  const successMsg = pickByLocale(locale, {
    vi: "Đã đăng xuất khỏi hệ thống.",
    en: "Signed out successfully.",
    "zh-CN": "已退出系统。",
  });
  const unconfirmedMsg = pickByLocale(locale, {
    vi: "Đã xoá phiên trên trình duyệt, nhưng chưa xác nhận được thu hồi phiên trên máy chủ.",
    en: "Local session cleared, but server token revocation could not be confirmed.",
    "zh-CN": "已清除浏览器会话，但无法确认服务器端会话已撤销。",
  });

  return NextResponse.json({
    result: true,
    data: { serverRevoked },
    message: serverRevoked ? successMsg : unconfirmedMsg,
    statusCode: 200,
  });
}
