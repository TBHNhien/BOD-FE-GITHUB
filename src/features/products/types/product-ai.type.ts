export const PRODUCT_AI_MODEL_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  DEPRECATED: "DEPRECATED",
} as const;

export type ProductAiModelStatus =
  (typeof PRODUCT_AI_MODEL_STATUS)[keyof typeof PRODUCT_AI_MODEL_STATUS];

export interface ProductAiUsageSummary {
  totalRequests: number;
  totalErrors: number;
  totalInputTokens: number;
  totalCachedInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  totalInputCost: number;
  totalCachedInputCost: number;
  totalOutputCost: number;
  totalCost: number;
  estimatedCacheSavings: number;
  taskCount: number;
}

export interface ProductAiModel {
  id: number;
  productId: number;
  name: string;
  provider: string;
  modelName: string;
  externalKey: string | null;
  status: ProductAiModelStatus;
  description: string | null;
  inputPricePerMillion: number | null;
  cachedInputPricePerMillion: number | null;
  outputPricePerMillion: number | null;
  currency: string;
  usageSummary: ProductAiUsageSummary;
}

export interface ProductAiModelWritePayload {
  name: string;
  provider: string;
  modelName: string;
  externalKey: string | null;
  status: ProductAiModelStatus;
  description: string | null;
  inputPricePerMillion: number | null;
  cachedInputPricePerMillion: number | null;
  outputPricePerMillion: number | null;
  currency: string;
}

export interface ProductAiUsage {
  id: number;
  productId: number;
  productAiModelId: number;
  aiModelDisplayName: string;
  provider: string;
  modelName: string;
  usageDate: string;
  taskName: string;
  requestCount: number;
  errorCount: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  inputCost: number;
  cachedInputCost: number;
  outputCost: number;
  cost: number;
  currency: string;
  notes: string | null;
}

export interface ProductAiUsageWritePayload {
  productAiModelId: number;
  usageDate: string;
  taskName: string;
  requestCount: number;
  errorCount: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  cost: number | null;
  currency: string | null;
  notes: string | null;
}

export interface ProductAiModelFilterParams {
  fromDate?: string;
  toDate?: string;
}

export interface ProductAiUsageFilterParams {
  aiModelId?: string;
  search?: string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  pageSize?: number;
}
