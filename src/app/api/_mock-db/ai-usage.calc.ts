import type {
  AiBudgetStatus,
  AiCustomerStage,
  AiDailyCostPoint,
  AiModelCostShare,
  AiProductUsageRow,
  AiProvider,
  AiStageCost,
  AiTenantUsageRow,
  AiUsagePeriod,
} from "@/features/ai-usage";
import {
  AI_DAILY_COST_CURRENT_MONTH,
  AI_DAILY_COST_PREVIOUS_MONTH_TAIL,
  AI_DEFAULT_MODEL_MIX,
  AI_PRODUCT_MODEL_MIX,
  AI_TENANT_TEMPLATE_PRODUCT_ID,
  AI_TENANT_USAGE_TEMPLATE,
  AI_USAGE_MONTH,
  type MockAiProductUsage,
} from "./ai-usage.seeds";

const STAGES: readonly AiCustomerStage[] = ["demo", "trial", "paid"];
const PERIODS: readonly AiUsagePeriod[] = ["month", "last7Days", "last30Days"];
const PROVIDERS: readonly AiProvider[] = ["OpenAI", "Anthropic", "Google"];
const NEAR_BUDGET_PERCENT = 80;

const sum = (values: readonly number[]) => values.reduce((acc, value) => acc + value, 0);
const round = (value: number, digits = 0) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

export const parsePeriod = (raw: string | null): AiUsagePeriod =>
  PERIODS.find((period) => period === raw) ?? "month";

export const parseStage = (raw: string | null): AiCustomerStage | null =>
  STAGES.find((stage) => stage === raw) ?? null;

export const parseProvider = (raw: string | null): AiProvider | null =>
  PROVIDERS.find((provider) => provider === raw) ?? null;

const MONTH_TOTAL = sum(AI_DAILY_COST_CURRENT_MONTH);

/** Hệ số quy đổi số liệu "tháng này" sang kỳ đang lọc (theo chuỗi chi phí ngày toàn hệ thống). */
export const periodScale = (period: AiUsagePeriod): number => {
  if (period === "last7Days") return sum(AI_DAILY_COST_CURRENT_MONTH.slice(-7)) / MONTH_TOTAL;
  if (period === "last30Days") {
    return (sum(AI_DAILY_COST_PREVIOUS_MONTH_TAIL) + MONTH_TOTAL) / MONTH_TOTAL;
  }
  return 1;
};

const toIsoDate = (year: number, month: number, day: number) =>
  `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

const isWeekend = (iso: string) => {
  const weekday = new Date(`${iso}T00:00:00Z`).getUTCDay();
  return weekday === 0 || weekday === 6;
};

export const periodRange = (period: AiUsagePeriod) => {
  if (period === "last7Days") return { start: "2026-11-14", end: AI_USAGE_MONTH.end };
  if (period === "last30Days") return { start: "2026-10-22", end: AI_USAGE_MONTH.end };
  return { start: AI_USAGE_MONTH.start, end: AI_USAGE_MONTH.end };
};

export const buildDailySeries = (period: AiUsagePeriod, factor: number): AiDailyCostPoint[] => {
  const previous = AI_DAILY_COST_PREVIOUS_MONTH_TAIL.map((cost, idx) => ({
    date: toIsoDate(2026, 10, 22 + idx),
    cost,
  }));
  const current = AI_DAILY_COST_CURRENT_MONTH.map((cost, idx) => ({
    date: toIsoDate(2026, 11, idx + 1),
    cost,
  }));
  let series = current;
  if (period === "last30Days") series = [...previous, ...current];
  if (period === "last7Days") series = current.slice(-7);

  return series.map((point) => ({
    date: point.date,
    cost: round(point.cost * factor, 2),
    isWeekend: isWeekend(point.date),
  }));
};

const monthTotalOf = (product: MockAiProductUsage) =>
  sum(STAGES.map((s) => product.costByStage[s]));

const budgetStatusOf = (
  hasUsage: boolean,
  budget: number | null,
  usedPercent: number | null,
): AiBudgetStatus => {
  if (!hasUsage) return "unused";
  if (!budget || usedPercent === null) return "noBudget";
  if (usedPercent >= 100) return "over";
  if (usedPercent >= NEAR_BUDGET_PERCENT) return "near";
  return "within";
};

export const toProductRow = (
  product: MockAiProductUsage,
  period: AiUsagePeriod,
  stage: AiCustomerStage | null,
): AiProductUsageRow => {
  const scale = periodScale(period);
  const monthTotal = monthTotalOf(product);
  const stageCost = stage ? product.costByStage[stage] : monthTotal;
  const stageShare = monthTotal > 0 ? stageCost / monthTotal : 0;
  const factor = stageShare * scale;
  const usedPercent =
    product.monthlyBudget && monthTotal > 0 ? (monthTotal / product.monthlyBudget) * 100 : null;

  return {
    productId: product.productId,
    name: product.name,
    description: product.description,
    requests: Math.round(product.requests * factor),
    tokensMillion: round(product.tokensMillion * factor, 1),
    cost: round(stageCost * scale, 2),
    previousCost: round(product.previousCost * factor, 2),
    successRate: product.successRate,
    monthlyBudget: product.monthlyBudget,
    monthToDateCost: monthTotal,
    budgetUsedPercent: usedPercent === null ? null : round(usedPercent, 1),
    forecastMonthCost: round(
      (monthTotal / AI_USAGE_MONTH.daysElapsed) * AI_USAGE_MONTH.daysInMonth,
      0,
    ),
    budgetStatus: budgetStatusOf(monthTotal > 0, product.monthlyBudget, usedPercent),
    overBudgetAction: product.overBudgetAction,
    costByStage: {
      demo: round(product.costByStage.demo * scale, 2),
      trial: round(product.costByStage.trial * scale, 2),
      paid: round(product.costByStage.paid * scale, 2),
    },
  };
};

export const sumStageCost = (rows: readonly AiProductUsageRow[]): AiStageCost => ({
  demo: round(sum(rows.map((row) => row.costByStage.demo)), 2),
  trial: round(sum(rows.map((row) => row.costByStage.trial)), 2),
  paid: round(sum(rows.map((row) => row.costByStage.paid)), 2),
});

export const matchesQuery = (q: string, ...fields: readonly string[]) =>
  !q || fields.some((field) => field.toLowerCase().includes(q));

export const buildModelMix = (row: AiProductUsageRow): AiModelCostShare[] =>
  (AI_PRODUCT_MODEL_MIX[row.productId] ?? AI_DEFAULT_MODEL_MIX).map(([provider, model, share]) => ({
    provider,
    model,
    cost: round(row.cost * share, 2),
    sharePercent: round(share * 100, 1),
  }));

/** Tenant mẫu quy đổi theo tỷ lệ chi phí/request của sản phẩm so với sản phẩm mẫu. */
export const buildTenantRows = (
  product: MockAiProductUsage,
  templateProduct: MockAiProductUsage,
  period: AiUsagePeriod,
): AiTenantUsageRow[] => {
  const templateCost = monthTotalOf(templateProduct);
  const costRatio = templateCost > 0 ? monthTotalOf(product) / templateCost : 0;
  const requestRatio =
    templateProduct.requests > 0 ? product.requests / templateProduct.requests : 0;
  const scale = periodScale(period);

  return AI_TENANT_USAGE_TEMPLATE.map((tenant) => ({
    tenantId: tenant.tenantId,
    name: tenant.name,
    industry: tenant.industry,
    customerType: tenant.customerType,
    stage: tenant.stage,
    plan: tenant.plan,
    requests: Math.round(tenant.requests * requestRatio * scale),
    cost: round(tenant.cost * costRatio * scale, 2),
    monthlyQuota: round(tenant.monthlyQuota * costRatio, 0),
    quotaUsedPercent: round((tenant.cost / tenant.monthlyQuota) * 100, 1),
  }));
};

export { AI_TENANT_TEMPLATE_PRODUCT_ID, monthTotalOf, round, sum };

export const okResponse = <T>(data: T) => ({
  result: true,
  data,
  message: "OK",
  statusCode: 200,
});
