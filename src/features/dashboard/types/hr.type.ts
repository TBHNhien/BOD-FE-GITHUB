import type { BlockDataStatus } from "./dashboard.type";

/** Màn 1.4 — BE chưa có module nhân sự: toàn bộ kiểu dưới đây là hợp đồng đề xuất, đang do mock BFF trả. */

export type HrDeptCode = "KD" | "SP" | "CN" | "TK" | "VH" | "TC";
export type HrTenureCode = "over2" | "from1to2" | "under1";
export type HrCostCategoryKey = "salary" | "bonus" | "benefits" | "trainingRecruit";
export type HrKpiKey =
  "headcount" | "hires" | "leavers" | "attritionRate" | "coreStaff" | "productivity";
export type HrDeltaUnit = "count" | "percent" | "points" | "none";

export interface HrCostRatioItem {
  key: HrCostCategoryKey;
  /** Tỷ trọng (%) trong tổng chi phí nhân sự. */
  percent: number;
}

export interface HrKpi {
  key: HrKpiKey;
  /** Số thô: người / % / VND. */
  value: number;
  delta: number;
  deltaUnit: HrDeltaUnit;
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

export interface HrMonthlyPoint {
  label: string;
  headcount: number;
  hires: number;
  leavers: number;
  attritionPercent: number;
}

/** So sánh tuyển mới / nghỉ việc giữa kỳ trước và kỳ này (ảnh 4-TQ-ref). */
export interface HrHiresLeavers {
  hiresPrevious: number;
  hiresCurrent: number;
  hiresDeltaPercent: number;
  leaversPrevious: number;
  leaversCurrent: number;
  leaversDeltaPercent: number;
}

/** Các chỉ số nhân sự nổi bật; số chưa nhập là `null`. */
export interface HrHighlights {
  dataStatus: BlockDataStatus;
  hiresActual: number;
  hiresPlan: number | null;
  trainingHours: number | null;
  trainingDeltaPercent: number | null;
  mandatoryTrainingPercent: number | null;
  enps: number | null;
  enpsDeltaPoints: number | null;
}

export interface HrPersonnelCostBreakdownItem {
  key: HrCostCategoryKey;
  amountVnd: number;
  percent: number;
}

/** Chi phí nhân sự trong kỳ từ mục Nhân sự đã nhập (đồng). */
export interface HrPersonnelCostSummary {
  dataStatus: BlockDataStatus;
  totalVnd: number | null;
  /** Số tháng trong kỳ đã nhập ít nhất một khoản. */
  enteredMonths: number;
  headcount: number | null;
  breakdown: HrPersonnelCostBreakdownItem[] | null;
}

export interface HrDashboardData {
  hiresLeavers: HrHiresLeavers;
  highlights: HrHighlights;
  personnelCost: HrPersonnelCostSummary;
  kpis: HrKpi[];
  departments: HrDepartment[];
  monthly: HrMonthlyPoint[];
  tenures: HrShare<HrTenureCode>[];
  costBreakdown: HrCostRatioItem[];
}
