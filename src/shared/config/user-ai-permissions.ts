/** User-scoped AI settings, separate from the role-based POLICY_CATALOG. */
export const USER_AI_PERMISSION_CODES = [
  "Ai.ReadCompanyDocument",
  "Ai.ReadProjectContract",
  "Ai.ReadProjectDelivery",
  "Ai.ReadAllProjects",
  "Ai.ReadAccountingDocument",
  "Ai.SendEmail",
] as const;

export type UserAiPermissionCode = (typeof USER_AI_PERMISSION_CODES)[number];

export const isUserAiPermissionCode = (code: string): code is UserAiPermissionCode =>
  USER_AI_PERMISSION_CODES.some((item) => item === code);

export const roleScopedPermissions = <T extends { code: string }>(items: readonly T[]): T[] =>
  items.filter((item) => !isUserAiPermissionCode(item.code));
