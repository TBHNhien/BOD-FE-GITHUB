import type { PartnerSortBy, SortDirection } from "../constants/partner.constants";
import type { PartnerContact } from "./partner-contact.type";

/** `partnerType` và `status` là chuỗi tự do do BE lưu (chưa có danh mục chuẩn). */
interface PartnerBase {
  id: number;
  code: string;
  name: string;
  partnerType: string;
  representativeName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  status: string;
  /** Cờ Chuyển Đổi Số nhà nước — `true` khi `partnerType` thường là `GOVERNMENT`. */
  isDigitalTransformation: boolean;
  provinceId: number | null;
  provinceCode: string | null;
  provinceName: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

/** Tóm tắt Sản phẩm/Dự án trong danh sách — mỗi ID một lần dù có nhiều vai trò. */
export interface PartnerUsageSummary {
  id: number;
  code: string;
  name: string;
}

export interface PartnerListItem extends PartnerBase {
  /** Sắp theo ID tăng dần; chưa liên kết là `[]`. Không có vai trò/ghi chú ở danh sách. */
  products: PartnerUsageSummary[];
  projects: PartnerUsageSummary[];
  productCount: number;
  projectCount: number;
}

/** Ở chi tiết, cùng một Sản phẩm/Dự án có thể xuất hiện nhiều dòng — mỗi vai trò một dòng. */
export interface PartnerProductUsage extends PartnerUsageSummary {
  pricingModel: string | null;
  /** Trạng thái của sản phẩm, không phải của đối tác. */
  status: string;
  relationType: string;
}

export interface PartnerProjectUsage extends PartnerUsageSummary {
  /** Trạng thái vòng đời của dự án. */
  status: string;
  relationType: string;
}

export interface PartnerDetail extends PartnerBase {
  contacts: PartnerContact[];
  notes: string | null;
  creatorId: number | null;
  lastModifierId: number | null;
  products: PartnerProductUsage[];
  projects: PartnerProjectUsage[];
}

export interface PartnerListResult {
  items: PartnerListItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Trường tuỳ chọn gửi `null` khi để trống — BE lưu thành `null`. */
export interface PartnerUpsertPayload {
  name: string;
  partnerType: string;
  status: string;
  representativeName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
}

export interface PartnerListParams {
  q?: string;
  partnerType?: string;
  status?: string;
  /** Bỏ đối tác nháp (`DRAFT`) khỏi danh sách. */
  excludeDraft?: boolean;
  productId?: number;
  projectId?: number;
  page?: number;
  pageSize?: number;
  sortBy?: PartnerSortBy;
  sortDir?: SortDirection;
}

export interface PartnerFilterDraft {
  partnerType: string;
  status: string;
  productId: string;
  projectId: string;
}

/** Lựa chọn cho bộ lọc Sản phẩm/Dự án. */
export interface PartnerFilterOption {
  id: number;
  code: string;
  name: string;
}

/** Một liên kết đối tác của Dự án/Sản phẩm (`GET /api/{projects|products}/{id}/partners`). */
export interface PartnerLink {
  partnerId: number;
  partnerCode: string;
  partnerName: string;
  relationType: string;
  notes: string | null;
}

/** Phần tử body của `PUT /api/{projects|products}/{id}/partners` — PUT thay toàn bộ danh sách. */
export interface PartnerLinkWriteItem {
  partnerId: number;
  relationType: string;
  notes: string | null;
}
