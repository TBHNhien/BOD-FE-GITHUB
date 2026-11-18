import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";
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
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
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

    const successMsg = locale === "en" ? "Signed out successfully." : "Đã đăng xuất khỏi hệ thống.";
    const unconfirmedMsg =
      locale === "en"
        ? "Local session cleared, but server token revocation could not be confirmed."
        : "Đã xoá phiên trên trình duyệt, nhưng chưa xác nhận được thu hồi phiên trên máy chủ.";

    return NextResponse.json({
      result: true,
      data: { serverRevoked },
      message: serverRevoked ? successMsg : unconfirmedMsg,
      statusCode: 200,
    });
  }

  clearAuthCookies(cookieStore);

  return NextResponse.json({
    result: true,
    data: { serverRevoked: true },
    message: "Đã đăng xuất khỏi hệ thống.",
    statusCode: 200,
  });
}
