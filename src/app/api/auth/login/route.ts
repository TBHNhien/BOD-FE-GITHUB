import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  REFRESH_COOKIE_NAME,
  ROLE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  type DemoRoleKey,
} from "@/shared/auth/auth.types";
import { ENV } from "@/shared/config/env";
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
  const cookieStore = await cookies();
  const isHttps = request.headers.get("x-forwarded-proto") === "https" || ENV.IS_PROD;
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
