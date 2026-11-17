import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  REFRESH_COOKIE_NAME,
  ROLE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
} from "@/shared/auth/auth.types";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  cookieStore.delete(REFRESH_COOKIE_NAME);
  cookieStore.delete(ROLE_COOKIE_NAME);

  return NextResponse.json({
    result: true,
    data: null,
    message: "Đã đăng xuất khỏi hệ thống.",
    statusCode: 200,
  });
}
