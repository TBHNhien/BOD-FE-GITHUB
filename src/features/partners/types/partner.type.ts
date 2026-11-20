import type { PartnerSortBy, SortDirection } from "../constants/partner.constants";

/** `partnerType` và `status` là chuỗi tự do do BE lưu (chưa có danh mục chuẩn). */
export interface PartnerListItem {
  id: number;
  code: string;
  name: string;
  partnerType: string;
  contactName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  status: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface PartnerDetail extends PartnerListItem {
  notes: string | null;
  creatorId: number | null;
  lastModifierId: number | null;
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
  code: string;
  name: string;
  partnerType: string;
  status: string;
  contactName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
}

export interface PartnerListParams {
  q?: string;
  partnerType?: string;
  status?: string;
  page?: number;
  pageSize?: number;
  sortBy?: PartnerSortBy;
  sortDir?: SortDirection;
}

export interface PartnerFilterDraft {
  partnerType: string;
  status: string;
}
