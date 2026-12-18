/** Giá trị lọc trạng thái trên URL; rỗng = tất cả. */
export const RESOURCE_ROLE_STATUS_FILTERS = ["active", "inactive"] as const;

export const toIsActiveParam = (value: string): boolean | undefined => {
  if (value === "active") return true;
  if (value === "inactive") return false;
  return undefined;
};
