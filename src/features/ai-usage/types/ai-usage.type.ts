export type AiUsagePeriod = "month" | "last7Days" | "last30Days";

/** Giai đoạn vòng đời khách hàng của sản phẩm SaaS: Demo (pre-sale) → Trial → Chính thức. */
export type AiCustomerStage = "demo" | "trial" | "paid";

export type AiProvider = "OpenAI" | "Anthropic" | "Google";

export type AiBudgetStatus = "within" | "near" | "over" | "noBudget" | "unused";

export type AiOverBudgetAction =
  "alertOnly" | "downgradeModel" | "requireApproval" | "blockRequests";

export type AiLicensePlan = "demo" | "trial" | "sme" | "business" | "enterprise";

export type AiPlanQuotaAction = "block" | "throttle" | "chargeOverage" | "alertOnly";

export type AiAlertRuleKind =
  | "budget80Percent"
  | "budget100Percent"
  | "forecastOverBudget"
  | "tenantOverQuota"
  | "errorRateSpike";

export type AiAlertKind = "productOverBudget" | "productNearBudget" | "tenantOverQuota";

export type AiAlertActionTaken = "blocked" | "throttled" | "pendingApproval" | "downgraded";

export type AiStageCost = Record<AiCustomerStage, number>;

export interface AiUsageFilterParams {
  period?: AiUsagePeriod;
  stage?: AiCustomerStage;
  productId?: string;
  provider?: AiProvider;
  q?: string;
}

export interface AiProductUsageRow {
  productId: string;
  name: string;
  description: string;
  requests: number;
  tokensMillion: number;
  /** USD trong kỳ đang lọc. */
  cost: number;
  previousCost: number;
  successRate: number | null;
  /** Ngân sách AI tháng (USD); `null` = chưa đặt. */
  monthlyBudget: number | null;
  monthToDateCost: number;
  budgetUsedPercent: number | null;
  forecastMonthCost: number;
  budgetStatus: AiBudgetStatus;
  overBudgetAction: AiOverBudgetAction;
  costByStage: AiStageCost;
}

export interface AiDailyCostPoint {
  date: string;
  cost: number;
  isWeekend: boolean;
}

export interface AiAlert {
  id: string;
  occurredAt: string;
  kind: AiAlertKind;
  productName: string;
  tenantName?: string;
  plan?: AiLicensePlan;
  used: number;
  limit: number;
  percent: number;
  actionTaken?: AiAlertActionTaken;
}

export interface AiUsageSummary {
  productsUsingAi: number;
  productsTotal: number;
  cost: number;
  previousCost: number;
  requests: number;
  tokensMillion: number;
  successRate: number;
  failedRequests: number;
  activeAgents: number;
  monthlyBudget: number;
  monthToDateCost: number;
  forecastMonthCost: number;
}

export interface AiUsageOverview {
  periodStart: string;
  periodEnd: string;
  summary: AiUsageSummary;
  dailyCost: AiDailyCostPoint[];
  /** Ngân sách/ngày để vẽ đường tham chiếu; `null` khi đang lọc một giai đoạn. */
  dailyBudget: number | null;
  costByStage: AiStageCost;
  products: AiProductUsageRow[];
  recentAlerts: AiAlert[];
}

export interface AiModelCostShare {
  provider: AiProvider;
  model: string;
  cost: number;
  sharePercent: number;
}

export interface AiTenantUsageRow {
  tenantId: string;
  name: string;
  industry: string;
  customerType: string;
  stage: AiCustomerStage;
  plan: AiLicensePlan;
  requests: number;
  cost: number;
  monthlyQuota: number;
  quotaUsedPercent: number;
}

export interface AiProductUsageDetail {
  periodStart: string;
  periodEnd: string;
  product: AiProductUsageRow;
  models: AiModelCostShare[];
  tenants: AiTenantUsageRow[];
}

export interface AiModelUsageRow {
  provider: AiProvider;
  model: string;
  usage: number;
  usageUnit: "millionTokens" | "minutes";
  cost: number;
  sharePercent: number;
  successRate: number;
  products: string[];
}

export interface AiProviderCostSummary {
  provider: AiProvider;
  cost: number;
  sharePercent: number;
  modelCount: number;
}

export interface AiProviderUsage {
  periodStart: string;
  periodEnd: string;
  totalCost: number;
  providers: AiProviderCostSummary[];
  models: AiModelUsageRow[];
}

export interface AiPlanQuota {
  plan: AiLicensePlan;
  quotaUsd: number;
  quotaPeriod: "month" | "trial";
  tenantCount: number;
  overQuotaCount: number;
  action: AiPlanQuotaAction;
}

export interface AiAlertRule {
  id: string;
  kind: AiAlertRuleKind;
  enabled: boolean;
}

export interface AiBudgetOverview {
  month: string;
  daysElapsed: number;
  daysInMonth: number;
  products: AiProductUsageRow[];
  plans: AiPlanQuota[];
  alertRules: AiAlertRule[];
  alerts: AiAlert[];
}

export interface AiProductBudgetPayload {
  monthlyBudget: number;
  overBudgetAction: AiOverBudgetAction;
}

export interface AiAlertRulesPayload {
  rules: Pick<AiAlertRule, "id" | "enabled">[];
}
