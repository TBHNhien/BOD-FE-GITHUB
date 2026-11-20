import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  fetchBackendMe,
  isHttpsRequest,
  postBackendLogin,
  resolveAuthLocale,
  setBackendAuthCookies,
} from "../_backend-auth";

interface LoginPayload {
  email?: string;
  password?: string;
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
