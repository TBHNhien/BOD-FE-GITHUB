import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  postBackendChangePassword,
  postBackendLogin,
  postBackendLogout,
  resolveAuthLocale,
} from "../_backend-auth";

interface ChangePasswordPayload {
  email?: string;
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

/**
 * Đổi mật khẩu từ trang đăng nhập (người dùng chưa có phiên): xác thực bằng mật khẩu hiện tại qua BE login,
 * rồi gọi BE `/users/me/change-password`. KHÔNG ghi cookie phiên — người dùng đăng nhập lại bằng mật khẩu mới.
 */
export async function POST(request: Request) {
  let body: ChangePasswordPayload = {};
  try {
    body = (await request.json()) as ChangePasswordPayload;
  } catch {
    body = {};
  }

  const email = (body.email ?? "").trim();
  const currentPassword = body.currentPassword ?? "";
  const newPassword = body.newPassword ?? "";
  const confirmPassword = body.confirmPassword ?? "";

  const cookieStore = await cookies();
  const locale = resolveAuthLocale(cookieStore, request);
  const en = locale === "en";

  const errors = [
    ...(!email
      ? [{ field: "email", message: en ? "Enter your email." : "Vui lòng nhập email." }]
      : []),
    ...(!currentPassword
      ? [
          {
            field: "currentPassword",
            message: en ? "Enter your current password." : "Vui lòng nhập mật khẩu hiện tại.",
          },
        ]
      : []),
    ...(!newPassword
      ? [
          {
            field: "newPassword",
            message: en ? "Enter a new password." : "Vui lòng nhập mật khẩu mới.",
          },
        ]
      : []),
    ...(newPassword && newPassword !== confirmPassword
      ? [
          {
            field: "confirmPassword",
            message: en ? "Passwords do not match." : "Mật khẩu nhập lại không khớp.",
          },
        ]
      : []),
    ...(newPassword && newPassword === currentPassword
      ? [
          {
            field: "newPassword",
            message: en
              ? "New password must differ from the current one."
              : "Mật khẩu mới phải khác mật khẩu hiện tại.",
          },
        ]
      : []),
  ];
  if (errors.length > 0) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: en ? "Please check the highlighted fields." : "Vui lòng kiểm tra lại thông tin.",
        statusCode: 400,
        errors,
      },
      { status: 400 },
    );
  }

  const loginResult = await postBackendLogin(email, currentPassword, locale, request);
  if (!loginResult.ok) {
    return NextResponse.json(loginResult.error, { status: loginResult.status });
  }

  const changeResult = await postBackendChangePassword(
    loginResult.tokens,
    { currentPassword, newPassword, confirmPassword },
    locale,
    request,
  );
  if (!changeResult.ok) {
    // Thu hồi phiên tạm vừa tạo để không để lại refresh token mồ côi.
    await postBackendLogout(
      loginResult.tokens.accessToken,
      loginResult.tokens.refreshToken,
      locale,
    );
    return NextResponse.json(changeResult.error, { status: changeResult.status });
  }

  return NextResponse.json({
    result: true,
    data: null,
    message: en
      ? "Password changed. Please sign in with your new password."
      : "Đổi mật khẩu thành công. Vui lòng đăng nhập bằng mật khẩu mới.",
    statusCode: 200,
  });
}
