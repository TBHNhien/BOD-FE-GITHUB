export interface IndustryRecord {
  id: number;
  code: string;
  name: string;
  description: string | null;
  isActive: boolean;
  creatorId: number | null;
  createdAt: string | null;
  lastModifierId: number | null;
  updatedAt: string | null;
}

export interface IndustryListResult {
  items: IndustryRecord[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface IndustryListParams {
  q?: string;
  /** Bỏ trống để lấy cả đang dùng và ngừng sử dụng. */
  isActive?: boolean;
  page: number;
  pageSize: number;
}

/** PUT thay toàn bộ trường sửa được — luôn gửi đủ, kể cả `isActive`. */
export interface IndustryUpsertPayload {
  code: string;
  name: string;
  description: string | null;
  isActive: boolean;
}
