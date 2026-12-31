import { pickByLocale } from "@/i18n/config";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { LOGIN_EMAIL_COOKIE_NAME, SESSION_ONLY_COOKIE_NAME } from "@/shared/auth/auth.types";
import {
  fetchBackendMe,
  isHttpsRequest,
  postBackendLogin,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "../_backend-auth";

const LOGIN_EMAIL_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

interface LoginPayload {
  email?: string;
  password?: string;
  rememberMe?: boolean;
}

export async function POST(request: Request) {
  let body: LoginPayload = {};
  try {
    body = (await request.json()) as LoginPayload;
  } catch {
    body = {};
  }

  const email = (body.email ?? "").trim();
  const password = body.password ?? "";
  const rememberMe = body.rememberMe !== false;

  const cookieStore = await cookies();
  const locale = resolveAuthLocale(cookieStore, request);
  const isHttps = isHttpsRequest(request);

  if (!email || !password) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: pickByLocale(locale, {
          vi: "Vui lòng nhập đầy đủ email và mật khẩu.",
          en: "Please enter your email and password.",
          "zh-CN": "请输入邮箱和密码。",
        }),
        statusCode: 400,
        errors: [
          ...(!email
            ? [
                {
                  field: "email",
                  message: pickByLocale(locale, {
                    vi: "Vui lòng nhập email công việc.",
                    en: "Enter your work email.",
                    "zh-CN": "请输入工作邮箱。",
                  }),
                },
              ]
            : []),
          ...(!password
            ? [
                {
                  field: "password",
                  message: pickByLocale(locale, {
                    vi: "Vui lòng nhập mật khẩu.",
                    en: "Enter your password.",
                    "zh-CN": "请输入密码。",
                  }),
                },
              ]
            : []),
        ],
      },
      { status: 400 },
    );
  }

  const loginResult = await postBackendLogin(email, password, locale, request);
  if (!loginResult.ok) {
    return NextResponse.json(loginResult.error, { status: loginResult.status });
  }

  const meOutcome = await fetchBackendMe(
    loginResult.tokens.accessToken,
    locale,
    loginResult.allowedRole,
  );

  if (meOutcome.kind !== "ok") {
    return NextResponse.json(meOutcome.error, { status: meOutcome.status });
  }

  const cookieOptions = { httpOnly: true, secure: isHttps, sameSite: "lax" as const, path: "/" };
  if (rememberMe) {
    cookieStore.delete(SESSION_ONLY_COOKIE_NAME);
    cookieStore.set(LOGIN_EMAIL_COOKIE_NAME, email, {
      ...cookieOptions,
      maxAge: LOGIN_EMAIL_MAX_AGE_SECONDS,
    });
  } else {
    cookieStore.set(SESSION_ONLY_COOKIE_NAME, "1", cookieOptions);
    cookieStore.delete(LOGIN_EMAIL_COOKIE_NAME);
  }
  setBackendAuthCookies(cookieStore, loginResult.tokens, isHttps, rememberMe);

  return NextResponse.json({
    result: true,
    data: meOutcome.user,
    message: pickByLocale(locale, {
      vi: "Đăng nhập thành công!",
      en: "Signed in successfully!",
      "zh-CN": "登录成功！",
    }),
    statusCode: 200,
  });
}
