export const AUDIT_LOG_CATEGORIES = ["all", "auth", "data"] as const;
export const AUDIT_LOG_SORT_DIRECTIONS = ["desc", "asc"] as const;

export const AUDIT_LOG_ACTION_TONES = {
  Create: "success",
  Update: "info",
  Delete: "danger",
  Login: "success",
  LoginFailed: "danger",
  Logout: "neutral",
} as const;

export const auditLogRowId = (item: {
  changeSetId: string;
  entityTable: string;
  entityId: string;
  action: string;
}): string => `${item.changeSetId}:${item.entityTable}:${item.entityId}:${item.action}`;
