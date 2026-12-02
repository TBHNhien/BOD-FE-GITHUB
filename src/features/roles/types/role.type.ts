export interface RoleListItem {
  id: number;
  name: string;
  nameEn: string;
  code: string;
  isActive: boolean;
  createdAt: string | null;
}

export interface RoleListResult {
  items: RoleListItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface RoleListParams {
  q?: string;
  isActive?: boolean;
  page: number;
  pageSize: number;
}

/**
 * Metadata hiển thị do BE trả (commit BE `f65ea7d`). Để optional vì môi trường BE cũ chưa có —
 * FE rơi về `name` / file dịch / mã phân hệ (xem `role.display.ts`).
 */
export interface RolePolicyDisplayMeta {
  nameEn?: string | null;
  moduleName?: string | null;
  moduleNameEn?: string | null;
  moduleOrder?: number | null;
}

export interface RolePolicyRef extends RolePolicyDisplayMeta {
  name: string;
  code: string;
  description: string | null;
  module?: string | null;
}

export interface RoleDetail {
  id: number;
  name: string;
  nameEn: string;
  code: string;
  description: string | null;
  isActive: boolean;
  createdAt: string | null;
  rolePolicies: RolePolicyRef[];
}

export interface RolePolicyCatalogItem extends RolePolicyDisplayMeta {
  id: number;
  code: string;
  name: string;
  description: string | null;
  module: string | null;
  isActive: boolean;
  isSystemPolicy: boolean;
}

export interface RoleCreatePayload {
  name: string;
  nameEn: string;
  description: string | null;
  selectedPolicyIds: number[];
}

export interface RoleUpdatePayload {
  name: string;
  nameEn: string;
  description: string | null;
  isActive: boolean;
  selectedPolicyIds?: number[];
}
