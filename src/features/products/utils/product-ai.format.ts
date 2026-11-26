import { numberToNumericText, numericTextToNumber } from "@/shared/utils/numeric-text";
import { PRODUCT_AI_MODEL_STATUS, type ProductAiModel } from "../types/product-ai.type";

const TOKENS_PER_UNIT = 1_000_000;

const roundCost = (value: number): number => Math.round(value * 1_000_000) / 1_000_000;

export const estimateUsageCost = ({
  inputTokens,
  outputTokens,
  inputPricePerMillion,
  outputPricePerMillion,
}: {
  inputTokens: number;
  outputTokens: number;
  inputPricePerMillion: number | null;
  outputPricePerMillion: number | null;
}): number | null => {
  if (inputPricePerMillion === null && outputPricePerMillion === null) return null;
  const total =
    inputTokens * (inputPricePerMillion ?? 0) + outputTokens * (outputPricePerMillion ?? 0);
  return roundCost(total / TOKENS_PER_UNIT);
};

export const formatAiMoney = (amount: number, currency: string): string => {
  const code = currency.trim().toUpperCase();
  const isVnd = code === "VND";
  return new Intl.NumberFormat(isVnd ? "vi-VN" : "en-US", {
    style: "currency",
    currency: code,
    minimumFractionDigits: isVnd ? 0 : 2,
    maximumFractionDigits: isVnd ? 0 : 6,
  }).format(amount);
};

export const formatUsageDate = (usageDate: string): string =>
  usageDate.split("-").reverse().join("/");

export interface ProductAiKpi {
  modelCount: number;
  activeModelCount: number;
  totalRequests: number;
  totalErrors: number;
  totalInputTokens: number;
  totalCachedInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  costByCurrency: { currency: string; amount: number }[];
}

export const summarizeProductAi = (models: readonly ProductAiModel[]): ProductAiKpi => {
  const costs = new Map<string, number>();
  const kpi: ProductAiKpi = {
    modelCount: models.length,
    activeModelCount: 0,
    totalRequests: 0,
    totalErrors: 0,
    totalInputTokens: 0,
    totalCachedInputTokens: 0,
    totalOutputTokens: 0,
    totalTokens: 0,
    costByCurrency: [],
  };

  for (const model of models) {
    const summary = model.usageSummary;
    if (model.status === PRODUCT_AI_MODEL_STATUS.ACTIVE) kpi.activeModelCount += 1;
    kpi.totalRequests += summary.totalRequests;
    kpi.totalErrors += summary.totalErrors;
    kpi.totalInputTokens += summary.totalInputTokens;
    kpi.totalCachedInputTokens += summary.totalCachedInputTokens;
    kpi.totalOutputTokens += summary.totalOutputTokens;
    kpi.totalTokens += summary.totalTokens;
    costs.set(model.currency, (costs.get(model.currency) ?? 0) + summary.totalCost);
  }

  kpi.costByCurrency = [...costs.entries()].map(([currency, amount]) => ({ currency, amount }));
  return kpi;
};

export const priceToFormText = (value: number | null): string => numberToNumericText(value);

export const formTextToOptionalNumber = (raw: string): number | null => numericTextToNumber(raw);
