import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ROLE_COOKIE_NAME, SESSION_COOKIE_NAME, type DemoRoleKey } from "@/shared/auth/auth.types";
import { buildDemoUser } from "../_session";

export async function GET() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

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
