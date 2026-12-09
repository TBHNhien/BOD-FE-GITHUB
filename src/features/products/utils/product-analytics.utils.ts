import type { StatusTone } from "@/shared/components";
import {
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
  type KnownPricingModel,
  type KnownProductStatus,
} from "../constants/product.constants";
import type { ProductAnalyticsItem } from "../types/product-analytics.type";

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

export const parsePositiveId = (raw: string): number | undefined => {
  const trimmed = raw.trim();
  if (!/^[1-9]\d*$/.test(trimmed)) return undefined;
  return Number(trimmed);
};

export const ANALYTICS_METRIC_MODES = ["revenue", "projects"] as const;

export type AnalyticsMetricMode = (typeof ANALYTICS_METRIC_MODES)[number];

export const getAnalyticsMetricValue = (
  item: ProductAnalyticsItem,
  mode: AnalyticsMetricMode,
): number => (mode === "revenue" ? (item.contractRevenue ?? 0) : item.periodLinkedProjects);

/** Format doanh thu theo `contractCurrency`; `MULTI` / thiếu → VND mặc định của màn. */
export const formatAnalyticsRevenue = (
  amount: number | null,
  currency: string | null | undefined,
  formatVnd: (value: number) => string,
  formatMoney: (value: number, currency: string) => string,
): string => {
  if (amount === null) return "—";
  const code = currency?.trim().toUpperCase();
  if (!code || code === "VND" || code === "MULTI") return formatVnd(amount);
  return formatMoney(amount, code);
};

export type AnalyticsInsightKey = "insightNotOperating";

export const resolveAnalyticsInsight = (
  item: ProductAnalyticsItem,
  isActive: boolean,
): AnalyticsInsightKey | null =>
  isActive && item.totalLinkedProjects === 0 ? "insightNotOperating" : null;
