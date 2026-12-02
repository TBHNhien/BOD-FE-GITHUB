export const SYSTEM_ROLE_CODE = "SUPERADMINISTRATOR";

export const isSystemRoleCode = (code: string | null | undefined): boolean =>
  code?.trim().toUpperCase() === SYSTEM_ROLE_CODE;

export const ROLE_STATUS_FILTERS = ["active", "inactive"] as const;
export type RoleStatusFilter = (typeof ROLE_STATUS_FILTERS)[number];

export const isRoleStatusFilter = (value: string): value is RoleStatusFilter =>
  (ROLE_STATUS_FILTERS as readonly string[]).includes(value);

export const toIsActiveParam = (value: string): boolean | undefined => {
  if (value === "active") return true;
  if (value === "inactive") return false;
  return undefined;
};
