import type { BlockDataStatus } from "./dashboard.type";

/** Màn 1.2 — quân số, tuyển/nghỉ, phòng ban, thâm niên lấy từ BE (`hr-overview`); điểm nhấn và chi phí lấy từ Nhập số liệu. */

/** 4 mốc thâm niên: Dưới 3T · Dưới 6T (3 – <6T) · Dưới 1Y (6 – <12T) · Trên 1Y. */
export type HrTenureCode = "under3m" | "from3to6m" | "from6to12m" | "over1y";
/** Cấp bậc nhập tay (HR_METRICS `levelExecutive/levelManager/levelStaff/levelContractor/levelIntern`). */
export type HrLevelCode = "executive" | "manager" | "staff" | "contractor" | "intern";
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
  /** Số thô: người / % / VND. `null` = API thật chưa có số cho chỉ số này → hiện 0. */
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

export interface HrOrgUnitHeadcount {
  orgUnitId: number;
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

export interface HrPersonnelCostBreakdownItem {
  key: HrCostCategoryKey;
  amountVnd: number;
  percent: number;
}

/** Chi phí nhân sự trong kỳ từ mục Nhân sự đã nhập (đồng). */
export interface HrPersonnelCostSummary {
  dataStatus: BlockDataStatus;
  totalVnd: number | null;
  /** Ô "Lương trung bình" (`baseSalary`) theo kỳ lọc: theo tháng = đúng số tháng đó, theo năm = tổng các tháng / 12. */
  averageSalaryVnd?: number | null;
  /** Số tháng trong kỳ đã nhập ít nhất một khoản. */
  enteredMonths: number;
  headcount: number | null;
  breakdown: HrPersonnelCostBreakdownItem[] | null;
}

export interface HrDashboardData {
  /** alse khi BE chưa có nhân sự nào được đồng bộ. */
  hasData: boolean;
  /** Nhân sự hiện hữu do BE tính = Tổng quân số − Tuyển mới trong kỳ. */
  existingHeadcount: number;
  /** Hai nhóm quy mô hiện hữu do BE trả; tổng hai nhóm là tâm donut Nhân Sự. */
  employeeCount: number;
  nonEmployeeCount: number;
  hiresLeavers: HrHiresLeavers;
  personnelCost: HrPersonnelCostSummary;
  kpis: HrKpi[];
  departments: HrDepartment[];
  monthly: HrMonthlyPoint[];
  tenures: HrShare<HrTenureCode>[];
  /** Rỗng khi kỳ đang xem chưa nhập cấp bậc. */
  levels: HrShare<HrLevelCode>[];
  /** Quân số từng đơn vị Org Chart nhập tay (`dept:{orgUnitId}`) của tháng mới nhất có nhập cho đơn vị đó, tính đến cuối kỳ; không có = chưa nhập → hiện 0. */
  departmentHeadcounts: HrOrgUnitHeadcount[];
  costBreakdown: HrCostRatioItem[];
}
