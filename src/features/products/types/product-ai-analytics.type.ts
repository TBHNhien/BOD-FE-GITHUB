import type { ProductAiModelStatus } from "./product-ai.type";

export type ProductAiAnalyticsPeriodType = "Day" | "Month" | "Quarter" | "Year" | "Custom";

export type ProductAiTokenTier = "INPUT" | "CACHED_INPUT" | "OUTPUT";

export interface ProductAiAnalyticsFilterParams {
  periodType?: ProductAiAnalyticsPeriodType;
  year?: number;
  quarter?: number;
  month?: number;
  specificDay?: string;
  fromDate?: string;
  toDate?: string;
  aiModelId?: string;
}

export interface ProductAiAnalyticsPeriodInfo {
  periodType: ProductAiAnalyticsPeriodType;
  fromDate: string;
  toDate: string;
  compareFromDate: string;
  compareToDate: string;
  displayText: string;
}

export interface ProductAiAnalyticsCurrencyCost {
  currency: string;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
  compareTotalCost: number;
  growthPercent: number | null;
  estimatedCacheSavings: number;
  avgCostPer1kRequests: number | null;
}

export interface ProductAiAnalyticsKpis {
  totalModels: number;
  activeModels: number;
  totalRequests: number;
  compareRequests: number;
  requestGrowthPercent: number | null;
  totalErrors: number;
  successRatePercent: number | null;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  compareTokens: number;
  tokenGrowthPercent: number | null;
  cacheHitRatePercent: number | null;
  avgTokensPerRequest: number | null;
  primaryCurrency: string;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
  compareTotalCost: number;
  costGrowthPercent: number | null;
  estimatedCacheSavings: number;
  avgCostPer1kRequests: number | null;
  costsByCurrency: ProductAiAnalyticsCurrencyCost[];
}

export interface ProductAiAmountByCurrency {
  currency: string;
  amount: number;
}

export interface ProductAiTokenTierBreakdown {
  tier: ProductAiTokenTier;
  label: string;
  tokens: number;
  tokenSharePercent: number;
  cost: number;
  costSharePercent: number;
  costsByCurrency: ProductAiAmountByCurrency[];
}

export interface ProductAiModelBreakdown {
  aiModelId: number;
  name: string;
  provider: string;
  modelName: string;
  status: ProductAiModelStatus;
  currency: string;
  inputPricePerMillion: number | null;
  cachedInputPricePerMillion: number | null;
  outputPricePerMillion: number | null;
  requestCount: number;
  errorCount: number;
  successRatePercent: number | null;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  tokenSharePercent: number;
  cacheHitRatePercent: number | null;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
  costSharePercent: number;
  estimatedCacheSavings: number;
  avgCostPer1kRequests: number | null;
}

export interface ProductAiTaskBreakdown {
  taskName: string;
  aiModelId: number;
  aiModelName: string;
  provider: string;
  modelName: string;
  currency: string;
  requestCount: number;
  errorCount: number;
  successRatePercent: number | null;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  tokenSharePercent: number;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
  costSharePercent: number;
  costPer1kRequests: number | null;
}

export interface ProductAiUsageTrendByModel {
  aiModelId: number;
  name: string;
  provider: string;
  modelName: string;
  currency: string;
  requestCount: number;
  errorCount: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
}

export interface ProductAiUsageTrendPoint {
  label: string;
  fromDate: string;
  toDate: string;
  requestCount: number;
  errorCount: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  primaryCurrency: string;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  totalCost: number;
  byModel: ProductAiUsageTrendByModel[];
}

export interface ProductAiAnalyticsResponse {
  periodInfo: ProductAiAnalyticsPeriodInfo;
  kpis: ProductAiAnalyticsKpis;
  tokenTierBreakdown: ProductAiTokenTierBreakdown[];
  modelBreakdown: ProductAiModelBreakdown[];
  taskBreakdown: ProductAiTaskBreakdown[];
  usageTrend: ProductAiUsageTrendPoint[];
}
