export interface SaasCategoryRecord {
  id: number;
  code: string;
  name: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
  creatorId: number | null;
  createdAt: string | null;
  lastModifierId: number | null;
  lastModifiedAt: string | null;
}

export interface SaasCategoryListParams {
  q?: string;
  /** Bỏ trống để lấy cả đang dùng và ngừng sử dụng. */
  isActive?: boolean;
}

export interface SaasCategoryWritePayload {
  name: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
}
