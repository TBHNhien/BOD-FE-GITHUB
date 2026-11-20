/** Giá trị lọc trạng thái trên URL; rỗng = tất cả. */
export const INDUSTRY_STATUS_FILTERS = ["active", "inactive"] as const;
export type IndustryStatusFilter = (typeof INDUSTRY_STATUS_FILTERS)[number];

export const isIndustryStatusFilter = (value: string): value is IndustryStatusFilter =>
  (INDUSTRY_STATUS_FILTERS as readonly string[]).includes(value);

export const toIsActiveParam = (value: string): boolean | undefined => {
  if (value === "active") return true;
  if (value === "inactive") return false;
  return undefined;
};
