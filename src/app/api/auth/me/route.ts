import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  REFRESH_COOKIE_NAME,
  ROLE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  type DemoRoleKey,
} from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";
import {
  clearAuthCookies,
  fetchBackendMe,
  isHttpsRequest,
  refreshBackendTokensDeduplicated,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "../_backend-auth";
import { buildDemoUser } from "../_session";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    const locale = resolveAuthLocale(cookieStore, request);
    const isHttps = isHttpsRequest(request);

    if (!accessToken && !refreshToken) {
      return NextResponse.json(
        {
          result: false,
          data: null,
          message: locale === "en" ? "Not authenticated." : "Chưa đăng nhập.",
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

  if (!accessToken) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Chưa đăng nhập.",
        statusCode: 401,
      },
      { status: 401 },
    );
  }

  const rawRole = cookieStore.get(ROLE_COOKIE_NAME)?.value;
  const roleKey: DemoRoleKey = rawRole === "viewer" ? "viewer" : "bod";

  return NextResponse.json({
    result: true,
    data: buildDemoUser(roleKey),
    message: "OK",
    statusCode: 200,
  });
}
