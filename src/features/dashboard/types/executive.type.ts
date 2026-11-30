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
}

export interface HrSnapshot {
  total: number;
  utilizationPercent: number;
  newHires: number;
  leavers: number;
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

export interface ActivityItem {
  id: string;
  title: string;
  /** Hiển thị thẳng (VD "Hôm nay, 16:20"). */
  timeText: string;
}

export interface AlertItem {
  id: string;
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
  hr: HrSnapshot;
  growth: GrowthSnapshot;
  activities: ActivityItem[];
  alerts: AlertItem[];
}
