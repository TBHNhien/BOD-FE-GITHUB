import type { UserSalutation } from "@/shared/types/user-salutation";

export type AuthSource = "backend";

export interface AuthUser {
  id: string;
  username?: string;
  fullName: string;
  email: string;
  avatarUrl?: string | null;
  salutation?: UserSalutation | null;
  roleName?: string;
  isSuperAdmin: boolean;
  allowedPolicyCodes: string[];
  authSource: AuthSource;
}

export const SESSION_COOKIE_NAME = "mebi_access_token";
export const REFRESH_COOKIE_NAME = "mebi_refresh_token";
/** Có mặt khi người dùng bỏ tick "Ghi nhớ đăng nhập": các lần làm mới phiên sau vẫn dùng cookie hết hạn theo trình duyệt. */
export const SESSION_ONLY_COOKIE_NAME = "mebi_session_only";
export const LOGIN_EMAIL_COOKIE_NAME = "mebi_login_email";
