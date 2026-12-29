import { pickByLocale } from "@/i18n/config";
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
  const t = (vi: string, en: string, zh: string) => pickByLocale(locale, { vi, en, "zh-CN": zh });

  const errors = [
    ...(!email
      ? [
          {
            field: "email",
            message: t("Vui lòng nhập email.", "Enter your email.", "请输入邮箱。"),
          },
        ]
      : []),
    ...(!currentPassword
      ? [
          {
            field: "currentPassword",
            message: t(
              "Vui lòng nhập mật khẩu hiện tại.",
              "Enter your current password.",
              "请输入当前密码。",
            ),
          },
        ]
      : []),
    ...(!newPassword
      ? [
          {
            field: "newPassword",
            message: t("Vui lòng nhập mật khẩu mới.", "Enter a new password.", "请输入新密码。"),
          },
        ]
      : []),
    ...(newPassword && newPassword !== confirmPassword
      ? [
          {
            field: "confirmPassword",
            message: t(
              "Mật khẩu nhập lại không khớp.",
              "Passwords do not match.",
              "两次输入的密码不一致。",
            ),
          },
        ]
      : []),
    ...(newPassword && newPassword === currentPassword
      ? [
          {
            field: "newPassword",
            message: t(
              "Mật khẩu mới phải khác mật khẩu hiện tại.",
              "New password must differ from the current one.",
              "新密码不能与当前密码相同。",
            ),
          },
        ]
      : []),
  ];
  if (errors.length > 0) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: t(
          "Vui lòng kiểm tra lại thông tin.",
          "Please check the highlighted fields.",
          "请检查标出的字段。",
        ),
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
    message: t(
      "Đổi mật khẩu thành công. Vui lòng đăng nhập bằng mật khẩu mới.",
      "Password changed. Please sign in with your new password.",
      "密码修改成功，请使用新密码登录。",
    ),
    statusCode: 200,
  });
}
