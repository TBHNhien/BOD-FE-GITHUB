import type { UserSalutation } from "@/shared/types/user-salutation";
import type { PartnerLink } from "@/features/partners";
/** Lĩnh vực gắn với sản phẩm (BE trả `[]` khi chưa liên kết, sắp theo id). */
export interface ProductIndustry {
  id: number;
  code: string;
  name: string;
}

/** Option của `GET /api/industries` — trả cả lĩnh vực đã ngừng dùng, vẫn được phép chọn. */
export interface IndustryOption extends ProductIndustry {
  isActive: boolean;
}

export interface ProductRecord {
  logoFileId: number | null;
  initialCost?: number | null;
  initialCostDate?: string | null;
  initialCostNote?: string | null;
  id: number;
  code: string;
  name: string;
  description: string | null;
  status: string;
  pricingModel: string | null;
  ownerUserId: number | null;
  demoUrl: string | null;
  creatorId: number | null;
  createdAt: string | null;
  lastModifierId: number | null;
  lastModifiedAt: string | null;
  industries: ProductIndustry[];
  /** Chỉ có ở chi tiết (`GET /api/products/{id}`); đọc/ghi riêng qua `/api/products/{id}/partners`. */
  partners?: PartnerLink[];
}

export interface ProductListResult {
  items: ProductRecord[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ProductUpsertPayload {
  initialCost?: number;
  initialCostDate?: string;
  /** Chỉ gửi khi cập nhật (tạo mới để BE tự sinh mã). */
  code?: string;
  name: string;
  status: string;
  description: string | null;
  pricingModel: string | null;
  ownerUserId: number | null;
  demoUrl: string | null;
  /** Luôn gửi mảng: `[]` gỡ hết liên kết khi PUT; `null` bị BE từ chối (400). */
  industryIds: number[];
  partnerIds?: number[];
}

export interface ProductFilterParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  pricingModel?: string;
  ownerUserId?: number;
  industryId?: number;
}

export interface ProductFilterDraft {
  status: string;
  pricingModel: string;
  ownerUserId: string;
  industryId: string;
}

export interface ProductOwnerOption {
  id: number;
  fullName: string;
  salutation?: UserSalutation | null;
  email: string;
  username: string;
}

export interface ProductOwnerOptionsResult {
  canListUsers: boolean;
  items: ProductOwnerOption[];
}
