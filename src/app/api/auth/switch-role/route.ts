import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ROLE_COOKIE_NAME, type DemoRoleKey } from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";
import { isHttpsRequest } from "../_backend-auth";
import { buildDemoUser } from "../_session";

interface SwitchRolePayload {
  roleKey?: DemoRoleKey;
}

export async function POST(request: Request) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Chức năng đổi quyền Demo đã tắt khi sử dụng xác thực Backend thật.",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  let body: SwitchRolePayload = {};
  try {
    body = (await request.json()) as SwitchRolePayload;
  } catch {
    body = {};
  }

  const roleKey: DemoRoleKey = body.roleKey === "viewer" ? "viewer" : "bod";
  const isHttps = isHttpsRequest(request);
  const cookieStore = await cookies();
  cookieStore.set(ROLE_COOKIE_NAME, roleKey, {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({
    result: true,
    data: buildDemoUser(roleKey),
    message:
      roleKey === "bod"
        ? "Đã chuyển sang quyền Ban điều hành (Toàn quyền)."
        : "Đã chuyển sang quyền Chuyên viên (Chỉ xem).",
    statusCode: 200,
  });
}
