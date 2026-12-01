import type { HrDepartment } from "@/features/dashboard";

export interface BodMember {
  id: number;
  fullName: string;
  position: string;
  notes: string | null;
}

/** Thành viên BOD là phần DUY NHẤT sửa được trên FE; CEO/phòng ban/nhân sự đồng bộ từ HRM (BE trả). */
export interface BodUpsertPayload {
  fullName: string;
  position: string;
  notes: string | null;
}

/** 6.1 Tổ chức & Org Chart — BE chưa có API, đang dùng mock `/api/mock/settings/org-chart`. */
export interface OrgChartData {
  board: BodMember[];
  departments: HrDepartment[];
}
