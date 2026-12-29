import { pickByLocale } from "@/i18n/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME } from "@/shared/auth/auth.types";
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
  const locale = resolveAuthLocale(cookieStore, request);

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

  return NextResponse.json({
    result: true,
    data: { refreshed: true },
    message: pickByLocale(locale, {
      vi: "Làm mới phiên thành công.",
      en: "Session refreshed.",
      "zh-CN": "会话刷新成功。",
    }),
    statusCode: 200,
  });
}
