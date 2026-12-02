/** Dữ liệu BỔ SUNG cho màn 1.1 mà BE chưa trả — hiện lấy từ BFF mock `/api/mock/overview/executive`. */
export interface TrendDelta {
  value: number;
  /** % thay đổi so với kỳ trước. */
  deltaPercent: number;
}

export interface RevenueStructureItem {
  key: string;
  label: string;
  valueBillion: number;
  percent: number;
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
  collectedBillion: number;
  upcomingBillion: number;
  overdueBillion: number;
  totalContractBillion: number;
}

/** Chuỗi 3 năm gần nhất (tỷ đồng) cho biểu đồ "Xu hướng tài chính". */
export interface YearlyTrend {
  labels: string[];
  revenueBillion: number[];
  costBillion: number[];
  profitBillion: number[];
}

/** Phân tích biên gộp & lợi nhuận trước/sau thuế (BE chưa trả chi tiết thuế TNDN). */
export interface ProfitabilitySnapshot {
  grossMarginPercent: number;
  grossMarginDeltaPoints: number;
  grossProfitBillion: number;
  profitBeforeTaxBillion: number;
  profitBeforeTaxDeltaPercent: number;
  profitBeforeTaxMarginPercent: number;
  profitAfterTaxBillion: number;
  profitAfterTaxDeltaPercent: number;
  taxRatePercent: number;
  taxAmountBillion: number;
}

export type BctcStatus = "closed" | "reconciling";

/** Tóm tắt Báo cáo tài chính (BCTC) theo kỳ — BE chưa có module kế toán. */
export interface AccountingBctcSnapshot {
  status: BctcStatus;
  periodLabel: string;
  updatedAt: string;
  totalAssetsBillion: number;
  currentAssetsBillion: number;
  totalLiabilitiesBillion: number;
  debtToAssetPercent: number;
  equityBillion: number;
  equityGrowthPercent: number;
  currentRatio: number;
}

export type PlannedExpenseStatus = "approved" | "pending";

export interface PlannedExpenseItem {
  id: string;
  key: "payroll" | "cloudLicense" | "equipmentVendor";
  amountBillion: number;
  dueDate: string;
  status: PlannedExpenseStatus;
}

/** Dự chi: các khoản chi dự kiến trong kỳ tới — BE chưa có. */
export interface AccountingPlannedExpenseSnapshot {
  totalBillion: number;
  approvedPercent: number;
  items: PlannedExpenseItem[];
}

/** Số dư quỹ (tiền mặt & tiền gửi ngân hàng) — BE chưa có. */
export interface AccountingFundsSnapshot {
  totalBillion: number;
  growthPercent: number;
  bankBillion: number;
  bankPercent: number;
  cashBillion: number;
  cashPercent: number;
  runwayMonths: number;
}

export interface AccountingSnapshot {
  bctc: AccountingBctcSnapshot;
  plannedExpenses: AccountingPlannedExpenseSnapshot;
  funds: AccountingFundsSnapshot;
}

export interface ExecutiveExtraData {
  /** KPI "Dòng tiền thuần" (tỷ đồng). */
  netCashflowBillion: number;
  profitability: ProfitabilitySnapshot;
  revenueStructure: RevenueStructureItem[];
  costStructure: RevenueStructureItem[];
  /** Mảng "Kinh doanh theo lĩnh vực": khách hàng + số KH SaaS (BE chưa có bảng khách hàng). */
  business: { customers: number; customerRevenueBillion: number; saasCustomers: number };
  receivables: ReceivablesSnapshot;
  accounting: AccountingSnapshot;
  yearlyTrend: YearlyTrend;
  /** Tăng trưởng so với cùng kỳ mà BE chưa trả (chi phí, biên lợi nhuận). */
  growth: { costPercent: number; marginPoints: number };
}
