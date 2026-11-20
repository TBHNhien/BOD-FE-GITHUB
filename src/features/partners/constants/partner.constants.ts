/** Giá trị gợi ý theo ví dụ trong contract BE — BE vẫn nhận chuỗi tự do, phân biệt hoa thường. */
export const PARTNER_TYPE = {
  CUSTOMER: "CUSTOMER",
  IMPLEMENTATION: "IMPLEMENTATION",
  TECHNOLOGY: "TECHNOLOGY",
  RESELLER: "RESELLER",
  SUPPLIER: "SUPPLIER",
} as const;

export type KnownPartnerType = (typeof PARTNER_TYPE)[keyof typeof PARTNER_TYPE];

export const PARTNER_TYPE_PRESETS: readonly KnownPartnerType[] = Object.values(PARTNER_TYPE);

export const PARTNER_STATUS = {
  ACTIVE: "ACTIVE",
  PROSPECT: "PROSPECT",
  INACTIVE: "INACTIVE",
} as const;

export type KnownPartnerStatus = (typeof PARTNER_STATUS)[keyof typeof PARTNER_STATUS];

export const PARTNER_STATUS_PRESETS: readonly KnownPartnerStatus[] = Object.values(PARTNER_STATUS);

export const PARTNER_SORT_FIELDS = ["name", "code", "createdAt", "updatedAt"] as const;
export type PartnerSortBy = (typeof PARTNER_SORT_FIELDS)[number];

export const SORT_DIRECTIONS = ["asc", "desc"] as const;
export type SortDirection = (typeof SORT_DIRECTIONS)[number];

export const DEFAULT_PARTNER_SORT_BY: PartnerSortBy = "updatedAt";
export const DEFAULT_PARTNER_SORT_DIR: SortDirection = "desc";

export const isKnownPartnerType = (value: string): value is KnownPartnerType =>
  (PARTNER_TYPE_PRESETS as readonly string[]).includes(value);

export const isKnownPartnerStatus = (value: string): value is KnownPartnerStatus =>
  (PARTNER_STATUS_PRESETS as readonly string[]).includes(value);
