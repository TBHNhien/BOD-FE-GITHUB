export type SaasPeriodType = "Month" | "Year";

export interface SaasPeriodQueryParams {
  periodType: SaasPeriodType;
  year: number;
  month?: number;
  asOfDate?: string;
  currency?: string;
}

export interface SaasFinancialsDto {
  contractValue: number;
  collectedAmount: number;
  totalCost: number | null;
  profit: number | null;
  isCostComplete: boolean;
  missingCostCount: number;
}

export interface SaasPortfolioSummaryDto {
  financials?: SaasFinancialsDto | null;
  totalProducts: number;
  totalCustomers: number | null;
  customerGrowthPercent: number | null;
  totalRevenue: number | null;
  revenueGrowthPercent: number | null;
  mrr: number | null;
  mrrGrowthPercent: number | null;
  arr: number | null;
  arrGrowthPercent: number | null;
}

export interface SaasMonthlyTrendPointDto {
  label: string;
  year: number;
  month: number;
  revenue: number | null;
  growthPercent: number | null;
  collectedAmount?: number | null;
  cost?: number | null;
  profit?: number | null;
}

export interface SaasCustomerStatusDto {
  total?: number | null;
  totalActive?: number | null;
  active: number | null;
  newCustomers: number | null;
  renewalDue: number | null;
  churned: number | null;
}

export interface SaasPortfolioProductDto {
  logoFileId?: number | null;
  financials?: SaasFinancialsDto | null;
  id: number;
  code: string;
  name: string;
  description: string | null;
  group: string | null;
  status: string;
  pricingModel: string | null;
  customers: number | null;
  customerGrowthPercent: number | null;
  revenue: number | null;
  revenueGrowthPercent: number | null;
  mrr: number | null;
  mrrGrowthPercent: number | null;
  arr: number | null;
  arrGrowthPercent: number | null;
  revenueSharePercent: number | null;
  customerSharePercent: number | null;
  monthlyRevenue: (number | null)[];
}

export interface SaasPortfolioResponse {
  year: number;
  periodType: SaasPeriodType;
  month: number | null;
  from: string;
  to: string;
  cutoffDate: string;
  summary: SaasPortfolioSummaryDto;
  monthlyTrend: SaasMonthlyTrendPointDto[];
  customerStatus: SaasCustomerStatusDto;
  products: SaasPortfolioProductDto[];
}

export interface SaasProductProfileDto {
  logoFileId?: number | null;
  id: number;
  code: string;
  name: string;
  description: string | null;
  group: string | null;
  status: string;
  pricingModel: string | null;
  version: string | null;
  versionDate: string | null;
  roadmapLabel: string | null;
}

export interface SaasProductKpiDto {
  customers: number | null;
  customerGrowthPercent: number | null;
  newCustomersYtd: number | null;
  newCustomersGrowthPercent: number | null;
  renewalDue: number | null;
  churned: number | null;
  churnedDeltaPercent: number | null;
  revenue: number | null;
  revenueGrowthPercent: number | null;
  mrr: number | null;
  mrrGrowthPercent: number | null;
  arr: number | null;
  arrGrowthPercent: number | null;
  marginPercent: number | null;
  marginDeltaPoints: number | null;
}

export interface SaasProductUsageDto {
  activeUsers: number | null;
  uptimePercent: number | null;
  avgLatencyMs: number | null;
  npsScore: number | null;
}

export interface SaasMixItemDto {
  label: string;
  /** Tỷ trọng theo API, tính theo phần trăm. */
  value: number;
  /** Doanh thu trong kỳ theo VND cho từng gói. */
  amount: number | null;
  /** Số thuê bao theo gói hoặc số khách hàng theo ngành. */
  count: number | null;
}

export interface SaasRoadmapItemDto {
  version: string;
  targetDate: string;
  summary: string;
  status: string;
}

export interface SaasCustomerCardDto {
  id: string;
  company: string;
  segment: string | null;
  groupStatus: string;
  planName: string | null;
  mrr: number | null;
  revenue: number | null;
  projects: number | null;
  products: string | null;
  since: string | null;
  expiryDate: string | null;
  representativeName: string | null;
}

export interface SaasProductPnlDto {
  revenue: number | null;
  directCost: number | null;
  opex: number | null;
  profit: number | null;
  marginPercent: number | null;
  directCostPercent: number | null;
  opexPercent: number | null;
}

export interface SaasMonthlyFinancePointDto {
  label: string;
  year: number;
  month: number;
  revenue: number | null;
  cost: number | null;
  profit: number | null;
  cashIn: number | null;
  cashOut: number | null;
}

export interface SaasProductContractsDto {
  total: number | null;
  active: number | null;
  activeValue: number | null;
  revenueYtd: number | null;
}

export interface SaasProductDocumentFileDto {
  /** ID của tài liệu dùng tại GET /api/documents/{documentId}/file. */
  documentId: number;
  fileName: string;
  updatedAt?: string | null;
}

export interface SaasProductDocumentCountDto {
  kind: string;
  label: string;
  count: number;
  files?: SaasProductDocumentFileDto[];
}

export interface SaasProductOverviewResponse {
  financials?: SaasFinancialsDto | null;
  year: number;
  periodType: SaasPeriodType;
  month: number | null;
  from: string;
  to: string;
  cutoffDate: string;
  product: SaasProductProfileDto;
  kpi: SaasProductKpiDto;
  usage: SaasProductUsageDto;
  packageMix: SaasMixItemDto[];
  industryMix: SaasMixItemDto[];
  roadmapItems: SaasRoadmapItemDto[];
  customerStatus: SaasCustomerStatusDto;
  customers: SaasCustomerCardDto[];
  pnl: SaasProductPnlDto;
  monthlyFinance: SaasMonthlyFinancePointDto[];
  contracts: SaasProductContractsDto;
  documents: SaasProductDocumentCountDto[];
}
