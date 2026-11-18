import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";
import {
  clearAuthCookies,
  isHttpsRequest,
  refreshBackendTokensDeduplicated,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "../_backend-auth";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;
  const isHttps = isHttpsRequest(request);
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    const locale = resolveAuthLocale(cookieStore, request);

    if (!refreshToken) {
      clearAuthCookies(cookieStore);
      return NextResponse.json(
        {
          result: false,
          data: null,
          message: locale === "en" ? "Session expired." : "Phiên đăng nhập đã hết hạn.",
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

    return NextResponse.json({
      result: true,
      data: { refreshed: true },
      message: locale === "en" ? "Session refreshed." : "Làm mới phiên thành công.",
      statusCode: 200,
    });
  }

  if (!refreshToken) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Phiên đăng nhập đã hết hạn.",
        statusCode: 401,
      },
      { status: 401 },
    );
  }

  cookieStore.set(SESSION_COOKIE_NAME, `mebi_at_refreshed_${Date.now()}`, {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return NextResponse.json({
    result: true,
    data: { refreshed: true },
    message: "Làm mới phiên thành công.",
    statusCode: 200,
  });
}
