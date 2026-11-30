/** Màn 1.5 — phần khách hàng/CRM BE chưa có: các kiểu dưới đây là hợp đồng đề xuất, đang do mock BFF trả. */

export type GeneralSegmentCode = "enterprise" | "sme" | "public" | "startup";
export type GeneralRegionCode = "north" | "central" | "south" | "abroad";
export type GeneralLifecycleCode = "lead" | "opty" | "customer" | "active" | "expanding";
export type GeneralRevenueMixCode = "saas" | "project" | "service";
export type GeneralTag = "project" | "customer" | "saas" | "opportunity";
export type GeneralSeverity = "high" | "medium" | "info";
export type GeneralActivityKind = "contract" | "release" | "customer" | "renewal" | "project";

export interface GeneralMetric {
  value: number;
  delta: number;
}

export interface GeneralTrendPoint {
  label: string;
  /** Khách hàng lũy kế. */
  customers: number;
  /** Dự án mới trong tháng. */
  newProjects: number;
  /** Doanh thu SaaS định kỳ (tỷ VND). */
  saasRevenueBillion: number;
}

export interface GeneralCountShare<TCode extends string> {
  code: TCode;
  count: number;
}

export interface GeneralRevenueMix {
  code: GeneralRevenueMixCode;
  /** VND. */
  amount: number;
}

export interface GeneralConversionRates {
  leadToOpty: number;
  optyToCustomer: number;
  retention: number;
  expansion: number;
}

export interface GeneralActivity {
  id: number;
  kind: GeneralActivityKind;
  title: string;
  detail: string;
  /** ISO 8601 UTC. */
  occurredAt: string;
}

export interface GeneralAlert {
  id: number;
  severity: GeneralSeverity;
  tag: GeneralTag;
  title: string;
  detail: string;
}

export interface GeneralMockData {
  customers: GeneralMetric;
  retentionPercent: GeneralMetric;
  satisfactionScore: GeneralMetric;
  trend: GeneralTrendPoint[];
  revenueMix: GeneralRevenueMix[];
  segments: GeneralCountShare<GeneralSegmentCode>[];
  lifecycle: GeneralCountShare<GeneralLifecycleCode>[];
  conversionRates: GeneralConversionRates;
  regions: GeneralCountShare<GeneralRegionCode>[];
  activities: GeneralActivity[];
  alerts: GeneralAlert[];
}
