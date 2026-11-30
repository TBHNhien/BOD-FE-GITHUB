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

export interface FunnelSnapshot {
  lead: number;
  opty: number;
  customer: number;
  leadToOptyPercent: number;
  optyToCustomerPercent: number;
  pipelineValueBillion: number;
}

export interface CashflowSnapshot {
  labels: string[];
  inflowBillion: number[];
  outflowBillion: number[];
  cumulativeNetBillion: number[];
  receivedBillion: number;
  spentBillion: number;
  netBillion: number;
  balanceBillion: number;
  receivedDeltaPercent: number;
  spentDeltaPercent: number;
  netDeltaPercent: number;
  balanceDeltaPercent: number;
}

/** MRR SaaS theo tháng + tăng trưởng MoM (BE chỉ có ARR theo sản phẩm, chưa có chuỗi theo tháng). */
export interface SaasMrrSnapshot {
  labels: string[];
  mrrBillion: number[];
  momPercent: number[];
  /** Số khách hàng SaaS và các delta hiển thị trên ô KPI. */
  customers: number;
  customersDelta: number;
  mrrDeltaPercent: number;
  arrDeltaPercent: number;
}

export interface HrSnapshot {
  total: number;
  utilizationPercent: number;
  newHires: number;
  leavers: number;
  totalDeltaPercent: number;
  /** Chênh lệch utilization, đơn vị điểm phần trăm (đpt). */
  utilizationDeltaPoints: number;
  newHiresDelta: number;
  leaversDelta: number;
  allocation: { label: string; value: number }[];
}

export interface GrowthSnapshot {
  labels: string[];
  projects: number[];
  saas: number[];
  customers: number[];
  yoyProjectsPercent: number;
  yoySaasPercent: number;
  yoyCustomersPercent: number;
}

export type AlertLevel = "high" | "medium" | "low";

export type ActivityKind = "project" | "contract" | "lead" | "hiring" | "release";

export type AlertKind = "cost" | "schedule" | "debt" | "churn" | "utilization";

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  title: string;
  /** Hiển thị thẳng (VD "Hôm nay, 16:20"). */
  timeText: string;
}

export interface AlertItem {
  id: string;
  /** Chỉ 1.1 dùng để chọn icon; các màn khác có thể bỏ trống. */
  kind?: AlertKind;
  title: string;
  level: AlertLevel;
}

export interface ExecutiveExtraData {
  customers: TrendDelta;
  headcount: TrendDelta;
  pipelineBillion: TrendDelta;
  revenueStructure: RevenueStructureItem[];
  funnel: FunnelSnapshot;
  cashflow: CashflowSnapshot;
  saasMrr: SaasMrrSnapshot;
  hr: HrSnapshot;
  growth: GrowthSnapshot;
  activities: ActivityItem[];
  alerts: AlertItem[];
}
