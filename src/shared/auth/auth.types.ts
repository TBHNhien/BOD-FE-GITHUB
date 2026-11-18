export type DemoRoleKey = "bod" | "viewer";

export type AuthSource = "backend" | "mock";

export interface AuthUser {
  id: string;
  username?: string;
  fullName: string;
  initials: string;
  email: string;
  avatarUrl?: string | null;
  roleName?: string;
  roleKey?: DemoRoleKey;
  isSuperAdmin: boolean;
  allowedPolicyCodes: string[];
  authSource: AuthSource;
}

export const SESSION_COOKIE_NAME = "mebi_access_token";
export const REFRESH_COOKIE_NAME = "mebi_refresh_token";
export const ROLE_COOKIE_NAME = "mebi_demo_role";
