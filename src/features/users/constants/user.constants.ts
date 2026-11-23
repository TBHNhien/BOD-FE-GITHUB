export const SYSTEM_USER_ID = 1;

export const isSystemUserId = (id: string | number | null | undefined): boolean =>
  Number(id) === SYSTEM_USER_ID;

export const USER_STATUS_FILTERS = ["verified", "disabled"] as const;
export type UserStatusFilter = (typeof USER_STATUS_FILTERS)[number];

export const isUserStatusFilter = (value: string): value is UserStatusFilter =>
  (USER_STATUS_FILTERS as readonly string[]).includes(value);

export const toUserStatusParam = (value: string): boolean | undefined => {
  if (value === "verified") return true;
  if (value === "disabled") return false;
  return undefined;
};
