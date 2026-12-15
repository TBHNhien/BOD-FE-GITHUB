import type { BlockDataStatus } from "./dashboard.type";

/**
 * Dữ liệu BỔ SUNG cho màn 1.1 mà BE chưa trả — lấy từ BFF `/api/dashboard/executive/manual-entries` (BE `/api/v1/dashboard/executive/manual-entries`).
 * Khối nào đã có số nhập tay thì BFF ghi đè; `dataStatus` cho biết khối đủ ("actual"), một phần ("partial")
 * hay chưa có ("none"). Số chưa có là `null` (khác 0) và giao diện hiển thị "—".
 */
export interface TrendDelta {
  value: number;
  /** % thay đổi so với kỳ trước. */
  deltaPercent: number;
}

export interface RevenueStructureItem {
  key: string;
  label: string;
  valueBillion: number | null;
  percent: number | null;
}

export type AlertLevel = "high" | "medium" | "low";

export type AlertKind = "cost" | "schedule" | "debt" | "churn" | "utilization";

export interface AlertItem {
  id: string;
  /** Chỉ dùng để chọn icon; có thể bỏ trống. */
  kind?: AlertKind;
  title: string;
  level: AlertLevel;
}

/** Cơ cấu thu tiền: đã thu / sắp thu (≤ 90 ngày) / còn phải thu (> 90 ngày). */
export interface ReceivablesSnapshot {
  dataStatus: BlockDataStatus;
  collectedBillion: number | null;
  upcomingBillion: number | null;
  overdueBillion: number | null;
  totalContractBillion: number | null;
}

/** Chuỗi 3 năm gần nhất (tỷ đồng) cho biểu đồ "Xu hướng tài chính". */
export interface YearlyTrend {
  labels: string[];
  revenueBillion: number[];
  costBillion: number[];
  profitBillion: number[];
}

/** Phân tích biên gộp & lợi nhuận trước/sau thuế, tính từ doanh thu và giá vốn đã nhập. */
export interface ProfitabilitySnapshot {
  dataStatus: BlockDataStatus;
  grossMarginPercent: number | null;
  grossMarginDeltaPoints: number | null;
  grossProfitBillion: number | null;
  profitBeforeTaxBillion: number | null;
  profitBeforeTaxDeltaPercent: number | null;
  profitBeforeTaxMarginPercent: number | null;
  profitAfterTaxBillion: number | null;
  profitAfterTaxDeltaPercent: number | null;
  taxRatePercent: number | null;
  taxAmountBillion: number | null;
}

export type BctcStatus = "closed" | "reconciling" | "open";

/** Tóm tắt Báo cáo tài chính (BCTC) theo kỳ — từ bảng cân đối đã nhập. */
export interface AccountingBctcSnapshot {
  dataStatus: BlockDataStatus;
  status: BctcStatus | null;
  periodLabel: string;
  updatedAt: string | null;
  totalAssetsBillion: number | null;
  currentAssetsBillion: number | null;
  totalLiabilitiesBillion: number | null;
  debtToAssetPercent: number | null;
  equityBillion: number | null;
  equityGrowthPercent: number | null;
  currentRatio: number | null;
}

export type PlannedExpenseStatus = "approved" | "pending";

export interface PlannedExpenseItem {
  id: string;
  /** Tên khoản dự chi do người dùng nhập. */
  title?: string;
  /** Khoá cũ của số mẫu, dùng khi không có `title`. */
  key?: "payroll" | "cloudLicense" | "equipmentVendor";
  amountBillion: number;
  /** `dd/MM` */
  dueDate: string;
  status: PlannedExpenseStatus;
}

/** Dự chi: các khoản chi dự kiến trong kỳ — từ danh sách dự chi đã nhập. */
export interface AccountingPlannedExpenseSnapshot {
  dataStatus: BlockDataStatus;
  totalBillion: number | null;
  approvedPercent: number | null;
  items: PlannedExpenseItem[];
}

/** Số dư quỹ (tiền mặt & tiền gửi ngân hàng) — từ mục Quỹ tiền đã nhập. */
export interface AccountingFundsSnapshot {
  dataStatus: BlockDataStatus;
  totalBillion: number | null;
  growthPercent: number | null;
  bankBillion: number | null;
  bankPercent: number | null;
  cashBillion: number | null;
  cashPercent: number | null;
  runwayMonths: number | null;
}

export interface AccountingSnapshot {
  bctc: AccountingBctcSnapshot;
  plannedExpenses: AccountingPlannedExpenseSnapshot;
  funds: AccountingFundsSnapshot;
}

/** Tiền đã thu trong kỳ từ lịch thu tiền (đồng). */
export interface EnteredCashflowSummary {
  dataStatus: BlockDataStatus;
  collectedInPeriodVnd: number | null;
}

interface EnteredFinanceFigures {
  revenueProjectAdjVnd: number | null;
  revenueSaasVnd: number | null;
  revenueServiceVnd: number | null;
  revenueOtherVnd: number | null;
  enteredRevenueTotalVnd: number | null;
  cogsTotalVnd: number | null;
  taxAmountVnd: number | null;
  /** Tổng doanh thu toàn công ty nhập tay (thẻ Tổng Doanh Thu ở tab Chi phí doanh nghiệp) — nguồn doanh thu của P&L. */
  revenueTotalVnd: number | null;
  /** Chi phí tổng do BE tự tính = Chi phí doanh nghiệp (không cộng giá vốn) từng tháng — nguồn chi phí của P&L. */
  costTotalVnd: number | null;
  /** Tổng cơ hội nhập tay (FINANCE.opportunityTotal), cộng dồn các tháng trong kỳ; `null` = cả kỳ chưa nhập. */
  opportunityTotalVnd: number | null;
}

/** Doanh thu, giá vốn, thuế, số tổng đã nhập cho kỳ này và kỳ trước (đồng). */
export interface EnteredFinanceRollup extends EnteredFinanceFigures {
  dataStatus: BlockDataStatus;
  revenueStatus: BlockDataStatus;
  cogsStatus: BlockDataStatus;
  previous: EnteredFinanceFigures;
}

/** Tóm tắt SaaS từ thuê bao đã nhập: khách đang hoạt động, MRR và ARR cuối kỳ (đồng). */
export interface EnteredSaasSummary {
  dataStatus: BlockDataStatus;
  activeCustomers: number | null;
  mrrVnd: number | null;
  arrVnd: number | null;
}

export interface ExecutiveExtraData {
  /** KPI "Dòng tiền thuần" (tỷ đồng); `null` khi thiếu một vế. */
  netCashflowBillion: number | null;
  netCashflowStatus: BlockDataStatus;
  cashflowEntry: EnteredCashflowSummary;
  enteredFinance: EnteredFinanceRollup;
  saasSummary: EnteredSaasSummary;
  profitability: ProfitabilitySnapshot;
  revenueStructure: RevenueStructureItem[];
  revenueStructureStatus: BlockDataStatus;
  costStructure: RevenueStructureItem[];
  /** Mảng "Kinh doanh theo lĩnh vực": khách hàng + số KH SaaS (BE chưa có bảng khách hàng). */
  business: { customers: number; customerRevenueBillion: number; saasCustomers: number };
  receivables: ReceivablesSnapshot;
  accounting: AccountingSnapshot;
  yearlyTrend: YearlyTrend;
  /** Tăng trưởng so với cùng kỳ mà BE chưa trả (chi phí, biên lợi nhuận). */
  growth: { costPercent: number; marginPoints: number };
}
