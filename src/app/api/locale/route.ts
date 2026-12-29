import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, isAppLocale, LOCALE_COOKIE_NAME, pickByLocale } from "@/i18n/config";
import { ENV } from "@/shared/config/env";

interface SetLocalePayload {
  locale?: string;
}

export async function POST(request: Request) {
  let body: SetLocalePayload = {};
  try {
    body = (await request.json()) as SetLocalePayload;
  } catch {
    body = {};
  }

  const locale = isAppLocale(body.locale) ? body.locale : DEFAULT_LOCALE;
  const isHttps = request.headers.get("x-forwarded-proto") === "https" || ENV.IS_PROD;
  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE_NAME, locale, {
    httpOnly: false,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return NextResponse.json({
    result: true,
    data: { locale },
    message: pickByLocale(locale, {
      vi: "Đã chuyển sang Tiếng Việt",
      en: "Switched to English",
      "zh-CN": "已切换为简体中文",
    }),
    statusCode: 200,
  });
}
