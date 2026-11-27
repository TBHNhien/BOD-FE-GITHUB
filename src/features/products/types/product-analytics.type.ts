import type { PartnerLink } from "@/features/partners";
import type { ProductIndustry } from "./product.type";

export interface ProductLookupOwner {
  id: number;
  fullName: string;
}

export interface ProductLookupIndustry {
  id: number;
  code: string;
  name: string;
  isActive: boolean;
}

export interface ProductLookupPartner {
  id: number;
  code: string;
  name: string;
  partnerType: string | null;
  status: string;
}

export interface ProductLookupsResponse {
  owners: ProductLookupOwner[];
  industries: ProductLookupIndustry[];
  partners: ProductLookupPartner[];
}

export type ProductAnalyticsPeriodType = "Day" | "Month" | "Quarter" | "Year" | "Custom";

export interface ProductAnalyticsFilterParams {
  periodType?: ProductAnalyticsPeriodType;
  year?: number;
  quarter?: number;
  month?: number;
  specificDay?: string;
  fromDate?: string;
  toDate?: string;
  search?: string;
  status?: string;
  pricingModel?: string;
  industryId?: number;
  ownerUserId?: number;
}

export interface ProductAnalyticsPeriodInfo {
  periodType: string;
  fromDate: string;
  toDate: string;
  compareFromDate: string;
  compareToDate: string;
  displayText: string;
}

export interface ProductAnalyticsCurrencySummary {
  currency: string;
  currentAmount: number;
  compareAmount: number;
  growthPercent: number | null;
}

export interface ProductAnalyticsSummary {
  totalProducts: number;
  activeProducts: number;
  aiEnabledProducts: number;
  productsWithProjects: number;
  totalLinkedProjects: number;
  totalContractRevenue: number;
  revenueGrowthPercent: number | null;
  totalAiModels: number;
  activeAiModels: number;
  totalAiRequests: number;
  totalAiErrors: number;
  aiSuccessRatePercent: number | null;
  totalInputTokens: number;
  totalCachedInputTokens: number;
  totalOutputTokens: number;
  totalAiTokens: number;
  tokenGrowthPercent: number | null;
  totalAiCostUsd: number;
  totalAiCostVnd: number;
  aiCostsByCurrency: ProductAnalyticsCurrencySummary[];
}

export interface ProductAnalyticsCurrencyAmount {
  currency: string;
  amount: number;
}

export interface ProductAnalyticsItem {
  id: number;
  code: string;
  name: string;
  description: string | null;
  status: string;
  pricingModel: string | null;
  demoUrl: string | null;
  ownerUserId: number | null;
  ownerName: string | null;
  createdAt: string | null;
  lastModifiedAt: string | null;
  industries: ProductIndustry[];
  partnerCount: number;
  partners: PartnerLink[];
  totalLinkedProjects: number;
  periodLinkedProjects: number;
  contractRevenue: number;
  totalContractRevenueAllTime: number;
  revenueGrowthPercent: number | null;
  aiModelCount: number;
  activeAiModelCount: number;
  aiProviders: string[];
  aiRequests: number;
  aiErrors: number;
  aiSuccessRatePercent: number | null;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  tokenSharePercent: number;
  aiCostUsd: number;
  aiCostVnd: number;
  aiCostsByCurrency: ProductAnalyticsCurrencyAmount[];
}

export interface ProductAiTrendByProduct {
  productId: number;
  productCode: string;
  productName: string;
  requestCount: number;
  totalTokens: number;
  costUsd: number;
  costVnd: number;
}

export interface ProductAiTrendPoint {
  label: string;
  fromDate: string;
  toDate: string;
  totalRequests: number;
  totalInputTokens: number;
  totalCachedInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  totalCostUsd: number;
  totalCostVnd: number;
  byProduct: ProductAiTrendByProduct[];
}

export interface ProductStatusBreakdownItem {
  status: string;
  productCount: number;
  aiEnabledProductCount: number;
  totalAiTokens: number;
}

export interface ProductIndustryBreakdownItem {
  industryId: number;
  industryCode: string;
  industryName: string;
  productCount: number;
  aiEnabledProductCount: number;
  contractRevenue: number;
  totalAiTokens: number;
  aiCostUsd: number;
  aiCostVnd: number;
}

export interface ProductAiModelBreakdownItem {
  provider: string;
  modelName: string;
  productCount: number;
  productNames: string[];
  requestCount: number;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  totalTokens: number;
  tokenSharePercent: number;
  costUsd: number;
  costVnd: number;
  costsByCurrency: ProductAnalyticsCurrencyAmount[];
}

export interface ProductTopAiTaskItem {
  productId: number;
  productCode: string;
  productName: string;
  productAiModelId: number;
  aiModelDisplayName: string;
  provider: string;
  modelName: string;
  taskName: string;
  requestCount: number;
  errorCount: number;
  totalTokens: number;
  cost: number;
  currency: string;
}

export interface ProductAnalyticsResponse {
  periodInfo: ProductAnalyticsPeriodInfo;
  summary: ProductAnalyticsSummary;
  products: ProductAnalyticsItem[];
  productAiTrend: ProductAiTrendPoint[];
  statusBreakdown: ProductStatusBreakdownItem[];
  industryBreakdown: ProductIndustryBreakdownItem[];
  aiModelBreakdown: ProductAiModelBreakdownItem[];
  topAiTasks: ProductTopAiTaskItem[];
}
