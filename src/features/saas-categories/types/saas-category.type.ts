export type SaasBillingCycle = "MONTHLY" | "QUARTERLY" | "YEARLY";

export interface SaasCategoryRecord {
  id: number;
  productId: number;
  productCode: string;
  productName: string;
  code: string;
  name: string;
  description: string | null;
  price: number | null;
  billingCycle: SaasBillingCycle;
  monthlyEquivalentPrice: number | null;
  currency: string;
  sortOrder: number;
  isActive: boolean;
  /** Tổng account đang hoạt động do BE trả về; API cũ có thể chưa trả trường này. */
  accountCount?: number | null;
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
}

export interface SaasCategoryWritePayload {
  productId: number;
  name: string;
  description: string | null;
  price: number | null;
  billingCycle: SaasBillingCycle;
  sortOrder: number;
  isActive: boolean;
}
