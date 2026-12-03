import type { HrDepartment } from "@/features/dashboard";
import type { BodMember } from "./org-chart-bod.type";

/** MOCK 6.1 — danh sách BOD ban đầu (FE sửa được, lưu tạm trong bộ nhớ BFF). */
export const INITIAL_BOD_MEMBERS: BodMember[] = [
  { id: 1, fullName: "Nguyễn Minh Khoa", position: "Chủ tịch HĐQT", notes: null },
  { id: 2, fullName: "Trần Thu Hà", position: "Thành viên HĐQT", notes: null },
  { id: 3, fullName: "Lê Quốc Bảo", position: "Thành viên HĐQT", notes: null },
];

/** MOCK — phòng ban đồng bộ từ HRM (khớp màn 1.4); BE sẽ trả khi tích hợp xong. */
export const HRM_DEPARTMENTS_MOCK: HrDepartment[] = [
  { code: "KD", headcount: 12, delta: 2 },
  { code: "SP", headcount: 13, delta: 1 },
  { code: "CN", headcount: 32, delta: 2 },
  { code: "TK", headcount: 16, delta: 0 },
  { code: "VH", headcount: 14, delta: 0 },
  { code: "TC", headcount: 3, delta: 0 },
];
