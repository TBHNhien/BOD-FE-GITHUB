import { pickByLocale } from "@/i18n/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import {
  clearAuthCookies,
  fetchBackendMe,
  isHttpsRequest,
  refreshBackendTokensDeduplicated,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "../_backend-auth";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;
  const locale = resolveAuthLocale(cookieStore, request);
  const isHttps = isHttpsRequest(request);

  if (!accessToken && !refreshToken) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: pickByLocale(locale, {
          vi: "Chưa đăng nhập.",
          en: "Not authenticated.",
          "zh-CN": "尚未登录。",
        }),
        statusCode: 401,
      },
      { status: 401 },
    );
  }

  if (accessToken) {
    const meOutcome = await fetchBackendMe(accessToken, locale);
    if (meOutcome.kind === "ok") {
      return NextResponse.json({
        result: true,
        data: meOutcome.user,
        message: "OK",
        statusCode: 200,
      });
    }

    if (meOutcome.kind === "transient_error") {
      return NextResponse.json(meOutcome.error, { status: meOutcome.status });
    }

    if (meOutcome.status === 403 || !refreshToken) {
      clearAuthCookies(cookieStore);
      return NextResponse.json(meOutcome.error, { status: 401 });
    }
  }

  if (!refreshToken) {
    clearAuthCookies(cookieStore);
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: pickByLocale(locale, {
          vi: "Phiên đăng nhập đã hết hạn.",
          en: "Session expired.",
          "zh-CN": "登录会话已过期。",
        }),
        statusCode: 401,
      },
      { status: 401 },
    );
  }

  const refreshOutcome = await refreshBackendTokensDeduplicated(refreshToken, locale);
  if (refreshOutcome.kind === "unauthorized") {
    clearAuthCookies(cookieStore);
    return NextResponse.json(refreshOutcome.error, { status: 401 });
  }

  if (refreshOutcome.kind === "transient_error") {
    return NextResponse.json(refreshOutcome.error, { status: refreshOutcome.status });
  }

  setBackendAuthCookies(cookieStore, refreshOutcome.tokens, isHttps);

  const retriedMe = await fetchBackendMe(refreshOutcome.tokens.accessToken, locale);
  if (retriedMe.kind === "ok") {
    return NextResponse.json({
      result: true,
      data: retriedMe.user,
      message: "OK",
      statusCode: 200,
    });
  }

  if (retriedMe.kind === "unauthorized") {
    clearAuthCookies(cookieStore);
    return NextResponse.json(retriedMe.error, { status: 401 });
  }

  return NextResponse.json(retriedMe.error, { status: retriedMe.status });
}
