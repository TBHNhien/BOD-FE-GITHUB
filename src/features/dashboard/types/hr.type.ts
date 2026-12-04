import type { BlockDataStatus } from "./dashboard.type";

/** Màn 1.2 — quân số, tuyển/nghỉ, phòng ban, thâm niên lấy từ BE (`hr-overview`); điểm nhấn và chi phí lấy từ Nhập số liệu. */

/** 4 mốc thâm niên liên tục (họp BOD 04/12/2026). */
export type HrTenureCode = "under3m" | "from3to6m" | "from6to12m" | "over1y";
/** Cấp bậc nhập tay (HR_METRICS `levelExecutive/levelManager/levelStaff`). */
export type HrLevelCode = "executive" | "manager" | "staff";
export type HrCostCategoryKey = "salary" | "bonus" | "benefits" | "trainingRecruit";
export type HrKpiKey =
  "headcount" | "hires" | "leavers" | "attritionRate" | "avgCost" | "productivity";
export type HrDeltaUnit = "count" | "percent" | "points" | "none";

export interface HrCostRatioItem {
  key: HrCostCategoryKey;
  /** Tỷ trọng (%) trong tổng chi phí nhân sự. */
  percent: number;
}

export interface HrKpi {
  key: HrKpiKey;
  /** Số thô: người / % / VND. `null` = API thật chưa có số cho chỉ số này → hiện "—". */
  value: number | null;
  /** null khi kỳ trước chưa có số để so. */
  delta: number | null;
  deltaUnit: HrDeltaUnit;
  /** Đánh dấu dữ liệu mẫu khi BE/nhập liệu chưa có số cho chỉ số này. */
  mock?: boolean;
}

export interface HrDepartment {
  code: string;
  name: string;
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
  hiresDeltaPercent: number | null;
  leaversPrevious: number;
  leaversCurrent: number;
  leaversDeltaPercent: number | null;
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
  /** alse khi BE chưa có nhân sự nào được đồng bộ. */
  hasData: boolean;
  hiresLeavers: HrHiresLeavers;
  highlights: HrHighlights;
  personnelCost: HrPersonnelCostSummary;
  kpis: HrKpi[];
  departments: HrDepartment[];
  monthly: HrMonthlyPoint[];
  tenures: HrShare<HrTenureCode>[];
  /** Rỗng khi kỳ đang xem chưa nhập cấp bậc. */
  levels: HrShare<HrLevelCode>[];
  costBreakdown: HrCostRatioItem[];
}
