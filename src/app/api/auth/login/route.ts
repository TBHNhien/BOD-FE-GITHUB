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
  fetchBackendMe,
  isHttpsRequest,
  postBackendLogin,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "../_backend-auth";
import { buildDemoUser } from "../_session";

interface LoginPayload {
  email?: string;
  password?: string;
  roleKey?: DemoRoleKey;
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

  const cookieStore = await cookies();
  const locale = resolveAuthLocale(cookieStore, request);
  const isHttps = isHttpsRequest(request);
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    if (!email || !password) {
      return NextResponse.json(
        {
          result: false,
          data: null,
          message:
            locale === "en"
              ? "Please enter your email and password."
              : "Vui lòng nhập đầy đủ email và mật khẩu.",
          statusCode: 400,
          errors: [
            ...(!email ? [{ field: "email", message: "Vui lòng nhập email công việc." }] : []),
            ...(!password ? [{ field: "password", message: "Vui lòng nhập mật khẩu." }] : []),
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

    setBackendAuthCookies(cookieStore, loginResult.tokens, isHttps);

    return NextResponse.json({
      result: true,
      data: meOutcome.user,
      message: locale === "en" ? "Signed in successfully!" : "Đăng nhập thành công!",
      statusCode: 200,
    });
  }

  if (!email || password.length < 4) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Thông tin đăng nhập chưa hợp lệ.",
        statusCode: 422,
        errors: [
          ...(!email ? [{ field: "email", message: "Vui lòng nhập email công việc." }] : []),
          ...(password.length < 4
            ? [{ field: "password", message: "Mật khẩu tối thiểu 4 ký tự." }]
            : []),
        ],
      },
      { status: 422 },
    );
  }

  const roleKey: DemoRoleKey = body.roleKey === "viewer" ? "viewer" : "bod";
  const user = buildDemoUser(roleKey);
  const cookieBase = {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax" as const,
    path: "/",
  };

  cookieStore.set(SESSION_COOKIE_NAME, `mebi_at_${Date.now()}`, {
    ...cookieBase,
    maxAge: 60 * 60 * 8,
  });
  cookieStore.set(REFRESH_COOKIE_NAME, `mebi_rt_${Date.now()}`, {
    ...cookieBase,
    maxAge: 60 * 60 * 24 * 7,
  });
  cookieStore.set(ROLE_COOKIE_NAME, roleKey, {
    ...cookieBase,
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({
    result: true,
    data: user,
    message: "Đăng nhập thành công!",
    statusCode: 200,
  });
}
