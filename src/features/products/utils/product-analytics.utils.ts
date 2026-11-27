import type { StatusTone } from "@/shared/components";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import {
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
  type KnownPricingModel,
  type KnownProductStatus,
} from "../constants/product.constants";
import type { ProductAnalyticsItem } from "../types/product-analytics.type";
import { formatAiMoney } from "./product-ai.format";

export const CHART_PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

export const getChartColor = (index: number): string => CHART_PALETTE[index % CHART_PALETTE.length];

const STATUS_LOOKUP = new Map<string, KnownProductStatus>(
  PRODUCT_STATUS_PRESETS.map((status) => [status.toUpperCase(), status]),
);

const PRICING_LOOKUP = new Map<string, KnownPricingModel>(
  PRODUCT_PRICING_MODEL_PRESETS.map((model) => [model.toUpperCase(), model]),
);

const STATUS_TONE_MAP: Record<KnownProductStatus, StatusTone> = {
  Active: "success",
  Beta: "info",
  Development: "warning",
  Inactive: "neutral",
};

export const normalizeProductStatus = (
  raw: string | null | undefined,
): KnownProductStatus | null =>
  raw ? (STATUS_LOOKUP.get(raw.trim().toUpperCase()) ?? null) : null;

export const normalizePricingModel = (raw: string | null | undefined): KnownPricingModel | null =>
  raw ? (PRICING_LOOKUP.get(raw.trim().toUpperCase()) ?? null) : null;

export const resolveAnalyticsStatusTone = (raw: string): StatusTone => {
  const known = normalizeProductStatus(raw);
  return known ? STATUS_TONE_MAP[known] : "info";
};

export const formatCompactTokens = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "0";
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) return `${formatDecimal(value / 1_000_000_000)}B`;
  if (abs >= 1_000_000) return `${formatDecimal(value / 1_000_000)}M`;
  if (abs >= 1_000) return `${formatDecimal(value / 1_000)}K`;
  return formatNumber(value);
};

export const parsePositiveId = (raw: string): number | undefined => {
  const trimmed = raw.trim();
  if (!/^[1-9]\d*$/.test(trimmed)) return undefined;
  return Number(trimmed);
};

export const ANALYTICS_METRIC_MODES = ["revenue", "tokens", "cost"] as const;

export type AnalyticsMetricMode = (typeof ANALYTICS_METRIC_MODES)[number];

export const getAnalyticsMetricValue = (
  item: ProductAnalyticsItem,
  mode: AnalyticsMetricMode,
  hasUsdCost: boolean,
): number => {
  if (mode === "revenue") return item.contractRevenue;
  if (mode === "tokens") return item.totalTokens;
  return hasUsdCost ? item.aiCostUsd : item.aiCostVnd;
};

export const formatAnalyticsPrimaryMetric = (
  item: ProductAnalyticsItem,
  mode: AnalyticsMetricMode,
): string => {
  if (mode === "revenue") return formatVndCurrency(item.contractRevenue);
  if (mode === "tokens") return formatCompactTokens(item.totalTokens);
  if (item.aiCostsByCurrency.length > 0) {
    return item.aiCostsByCurrency
      .map((entry) => formatAiMoney(entry.amount, entry.currency))
      .join(" · ");
  }
  return formatAiMoney(item.aiCostUsd, "USD");
};

export const formatSuccessRate = (rate: number | null): string =>
  rate === null ? "—" : `${formatDecimal(rate)}%`;

export type AnalyticsInsightKey = "insightCostNoRevenue" | "insightErrors" | "insightNotOperating";

export const resolveAnalyticsInsight = (
  item: ProductAnalyticsItem,
  isActive: boolean,
): AnalyticsInsightKey | null => {
  const hasAiSpend =
    item.aiCostUsd > 0 ||
    item.aiCostVnd > 0 ||
    item.aiCostsByCurrency.some((entry) => entry.amount > 0);
  if (hasAiSpend && item.contractRevenue === 0) return "insightCostNoRevenue";
  if (item.aiErrors > 0) return "insightErrors";
  if (isActive && item.totalLinkedProjects === 0 && item.activeAiModelCount === 0) {
    return "insightNotOperating";
  }
  return null;
};
