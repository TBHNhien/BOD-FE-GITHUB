import type { PolicyCode } from "@/shared/config/policies";

export type DemoRoleKey = "bod" | "viewer";

export interface AuthUser {
  id: string;
  fullName: string;
  initials: string;
  email: string;
  roleKey: DemoRoleKey;
  isSuperAdmin: boolean;
  allowedPolicyCodes: PolicyCode[];
}

export const SESSION_COOKIE_NAME = "mebi_access_token";
export const REFRESH_COOKIE_NAME = "mebi_refresh_token";
export const ROLE_COOKIE_NAME = "mebi_demo_role";
