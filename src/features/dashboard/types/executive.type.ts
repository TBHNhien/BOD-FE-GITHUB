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

export interface ExecutiveExtraData {
  /** KPI "Dòng tiền thuần" (tỷ đồng). */
  netCashflowBillion: number;
  revenueStructure: RevenueStructureItem[];
  costStructure: RevenueStructureItem[];
  /** Mảng "Kinh doanh theo lĩnh vực": khách hàng + số KH SaaS (BE chưa có bảng khách hàng). */
  business: { customers: number; customerRevenueBillion: number; saasCustomers: number };
  receivables: ReceivablesSnapshot;
  yearlyTrend: YearlyTrend;
  /** Tăng trưởng so với cùng kỳ mà BE chưa trả (chi phí, biên lợi nhuận). */
  growth: { costPercent: number; marginPoints: number };
}
