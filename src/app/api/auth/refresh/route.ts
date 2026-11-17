import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { REFRESH_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/shared/auth/auth.types";
import { ENV } from "@/shared/config/env";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_COOKIE_NAME)?.value;

  if (!refreshToken) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Phiên đăng nhập đã hết hạn.",
        statusCode: 401,
      },
      { status: 401 },
    );
  }

  const isHttps = request.headers.get("x-forwarded-proto") === "https" || ENV.IS_PROD;

  cookieStore.set(SESSION_COOKIE_NAME, `mebi_at_refreshed_${Date.now()}`, {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return NextResponse.json({
    result: true,
    data: { refreshed: true },
    message: "Làm mới phiên thành công.",
    statusCode: 200,
  });
}
