export type SaasBillingCycle = "MONTHLY" | "QUARTERLY" | "YEARLY";

export interface SaasCategoryProduct {
  productId: number;
  productCode: string;
  productName: string;
  revenueSharePercent: number | null;
}

export interface SaasCategoryRecord {
  id: number;
  code: string;
  name: string;
  description: string | null;
  price: number | null;
  billingCycle: SaasBillingCycle;
  monthlyEquivalentPrice: number | null;
  currency: string;
  sortOrder: number;
  isActive: boolean;
  isCombo: boolean;
  products: SaasCategoryProduct[];
  creatorId: number | null;
  createdAt: string | null;
  lastModifierId: number | null;
  lastModifiedAt: string | null;
}

export interface SaasCategoryListParams {
  q?: string;
  /** Bỏ trống để lấy cả đang dùng và ngừng sử dụng. */
  isActive?: boolean;
  productId?: number;
  isCombo?: boolean;
}

export interface SaasCategoryProductLinkPayload {
  productId: number;
  revenueSharePercent?: number | null;
}

export interface SaasCategoryWritePayload {
  name: string;
  description: string | null;
  price: number | null;
  billingCycle: SaasBillingCycle;
  sortOrder: number;
  isActive: boolean;
  /** Gửi `[]` để xoá hết SP; gửi danh sách mới để thay thế. */
  products?: SaasCategoryProductLinkPayload[] | null;
  productIds?: number[] | null;
}
