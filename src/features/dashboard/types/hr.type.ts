/** Màn 1.4 — BE chưa có module nhân sự: toàn bộ kiểu dưới đây là hợp đồng đề xuất, đang do mock BFF trả. */

export type HrDeptCode = "KD" | "SP" | "CN" | "TK" | "VH" | "TC";
export type HrActivityCode = "project" | "saas" | "rnd" | "sales" | "ops";
export type HrSkillCode = "software" | "dataAi" | "delivery" | "product" | "sales" | "ops";
export type HrLevelCode = "leader" | "manager" | "senior" | "mid" | "junior";
export type HrTenureCode = "over5" | "from3to5" | "from1to3" | "under1";
export type HrKpiKey =
  "headcount" | "hires" | "leavers" | "fillRate" | "cost" | "workDays" | "engagement";
export type HrDeltaUnit = "count" | "percent" | "points";
export type HrPriority = "high" | "medium";
export type HrAlertCode =
  "attritionRisk" | "projectShortage" | "overload" | "attritionRise" | "keyPosition";
export type HrInsightCode = "stable" | "fillRate" | "rebalance" | "hiring" | "succession";

export interface HrKpi {
  key: HrKpiKey;
  /** Số thô: người / % / VND / ngày công / điểm (thang 10). */
  value: number;
  delta: number;
  deltaUnit: HrDeltaUnit;
  /** Chỉ có với KPI dạng số đếm: hiển thị kèm trong ngoặc, VD `+5 (+6,0%)`. */
  deltaPercent?: number;
}

export interface HrDepartment {
  code: HrDeptCode;
  headcount: number;
  delta: number;
}

export interface HrShare<TCode extends string> {
  code: TCode;
  headcount: number;
}

export interface HrSkillLevel {
  code: HrSkillCode;
  percent: number;
}

export interface HrProjectStaffing {
  id: number;
  code: string;
  name: string;
  headcount: number;
  sharePercent: number;
  /** `IN_PROGRESS` | `PLANNED` — cùng bộ trạng thái dự án của BE. */
  status: string;
}

export interface HrMonthlyPoint {
  label: string;
  headcount: number;
  hires: number;
  leavers: number;
  attritionPercent: number;
}

/** Nhóm vai trò của vị trí tuyển — chỉ để chọn icon. */
export type HrOpeningRole = "code" | "ai" | "product" | "business" | "delivery";

export interface HrOpening {
  id: number;
  title: string;
  role: HrOpeningRole;
  deptCode: HrDeptCode;
  quantity: number;
  priority: HrPriority;
}

export interface HrKeyPerson {
  id: number;
  fullName: string;
  initials: string;
  roleText: string;
  tenureYears: number;
  rating: number;
}

export interface HrAlert {
  id: number;
  code: HrAlertCode;
  severity: HrPriority | "info";
  /** Số liệu chèn vào câu cảnh báo (số người / điểm %). */
  value: number;
}

export interface HrInsight {
  code: HrInsightCode;
  value: number;
}

export interface HrDashboardData {
  kpis: HrKpi[];
  departments: HrDepartment[];
  activities: HrShare<HrActivityCode>[];
  projectStaffing: HrProjectStaffing[];
  monthly: HrMonthlyPoint[];
  skills: HrSkillLevel[];
  levels: HrShare<HrLevelCode>[];
  tenures: HrShare<HrTenureCode>[];
  openings: HrOpening[];
  keyPeople: HrKeyPerson[];
  alerts: HrAlert[];
  insights: HrInsight[];
}
