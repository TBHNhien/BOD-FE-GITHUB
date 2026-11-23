"use client";

import { useMemo } from "react";
import type { PolicyCode } from "@/shared/config/policies";
import { usePermissions } from "./use-permissions";

/** Tài nguyên có đủ bộ quyền CRUD theo quy chuẩn BE (`Module.Action`). */
export type CrudResource = "Project" | "Product" | "Partner" | "Industry" | "Role" | "User";

export interface ResourcePermissions {
  /** `ReadAll` — xem danh sách (kể cả danh mục chọn). */
  canList: boolean;
  /** `Read` — mở chi tiết. */
  canView: boolean;
  canCreate: boolean;
  /** `Update` — sửa hồ sơ, đổi trạng thái, ghi dữ liệu con (liên kết, tài chính, tiến độ…). */
  canUpdate: boolean;
  canDelete: boolean;
}

/**
 * Quyền CRUD của một tài nguyên, đúng mã BE (FE_POLICY_CONVENTIONS.md). Mọi nút thêm/sửa/xoá
 * và mọi truy vấn danh mục của module khác phải lấy quyền từ đây hoặc `can(...)`, không đoán theo vai trò.
 */
export const useResourcePermissions = (resource: CrudResource): ResourcePermissions => {
  const { can } = usePermissions();

  return useMemo(() => {
    const code = (action: string) => `${resource}.${action}` as PolicyCode;
    return {
      canList: can(code("ReadAll")),
      canView: can(code("Read")),
      canCreate: can(code("Create")),
      canUpdate: can(code("Update")),
      canDelete: can(code("Delete")),
    };
  }, [can, resource]);
};
