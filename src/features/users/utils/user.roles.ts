import { isSystemRoleCode, type RoleListItem } from "@/features/roles";
import type { UserRoleRef } from "../types/user.type";

export interface ResolvedUserRole {
  roleId: number | null;
  ambiguous: boolean;
  unmatched: boolean;
}

const normalize = (value: string | null | undefined): string => value?.trim().toLowerCase() ?? "";

export const filterAssignableRoles = (catalog: RoleListItem[]): RoleListItem[] =>
  catalog.filter((role) => role.isActive && !isSystemRoleCode(role.code));

export const resolveAssignedRoleId = (
  userRoles: UserRoleRef[],
  catalog: RoleListItem[],
): ResolvedUserRole => {
  const assignable = filterAssignableRoles(catalog);
  if (userRoles.length === 0) {
    return { roleId: null, ambiguous: false, unmatched: true };
  }

  const matches = new Map<number, RoleListItem>();
  for (const assigned of userRoles) {
    const nameKey = normalize(assigned.name);
    const normalizedKey = normalize(assigned.normalizedName);
    for (const role of assignable) {
      const roleName = normalize(role.name);
      const roleCode = normalize(role.code);
      const hit =
        (nameKey.length > 0 && (nameKey === roleName || nameKey === roleCode)) ||
        (normalizedKey.length > 0 && (normalizedKey === roleName || normalizedKey === roleCode));
      if (hit) matches.set(role.id, role);
    }
  }

  if (matches.size === 1) {
    const only = [...matches.values()][0];
    return { roleId: only?.id ?? null, ambiguous: false, unmatched: false };
  }
  if (matches.size > 1) {
    return { roleId: null, ambiguous: true, unmatched: false };
  }
  return { roleId: null, ambiguous: false, unmatched: true };
};
