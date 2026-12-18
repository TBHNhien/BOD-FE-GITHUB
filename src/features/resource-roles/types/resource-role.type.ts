/** Vai trò nhân sự + đơn giá mặc định (`/api/resource-roles`, DASHBO-186). */
export interface ResourceRole {
  id: number;
  code: string;
  name: string;
  defaultUnitCost: number;
  currency: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
  /** Số dự án đang gán vai trò này với số lượng > 0 — > 0 thì BE chặn xoá (409). */
  assignedProjectCount: number;
  createdAt: string | null;
  lastModifiedAt: string | null;
}

export interface ResourceRoleListParams {
  q?: string;
  /** Bỏ trống để lấy cả đang dùng và ngừng sử dụng. */
  isActive?: boolean;
}

/** POST/PUT thay toàn bộ trường; `code` rỗng khi tạo = BE tự sinh từ tên. */
export interface ResourceRoleUpsertPayload {
  code: string | null;
  name: string;
  defaultUnitCost: number;
  currency: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
}
