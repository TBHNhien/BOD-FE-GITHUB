import type { BlockDataStatus } from "./dashboard.type";

/** Màn 1.3 — dữ liệu BỔ SUNG mà BE chưa trả; BFF `/api/mock/overview/general` ghi đè bằng số đã nhập. */
export type GeneralRevenueCode = "project" | "saas" | "other";
export type GeneralFieldCode = "agri" | "manufacturing" | "commerce" | "government" | "otherField";
export type ProjectDocCode = "contract" | "appendix" | "sow" | "acceptance";
export type SaasPricingTierCode = "starter" | "pro" | "enterprise";

export interface ProjectDocSummary {
  code: ProjectDocCode;
  completedCount: number;
  totalCount: number;
}

export interface ProjectPillarMock {
  fallbackRevenueBillion: number;
  marginPercent: number;
  fallbackAcceptanceRatePercent: number;
  docs: ProjectDocSummary[];
  crm: {
    openOpportunities: number;
    pipelineBillion: number;
    winRatePercent: number;
    wonInPeriod: number;
  };
}

export interface SaasPricingTierSummary {
  code: SaasPricingTierCode;
  customerCount: number | null;
  revenueSharePercent: number | null;
}

export interface SaasTopProductEntry {
  id: string;
  name: string;
  arrVnd: number;
  customerCount: number;
}

/** Danh mục SaaS từ thuê bao đã nhập (đồng). */
export interface SaasPortfolioEntry {
  dataStatus: BlockDataStatus;
  activeCustomers: number | null;
  revenueGeneratingCount: number | null;
  mrrVnd: number | null;
  arrVnd: number | null;
  growthPercent: number | null;
  topProducts: SaasTopProductEntry[];
}

/** P&L sản phẩm SaaS: doanh thu = tổng MRR các tháng trong kỳ, chi phí từ mục Chi phí SaaS (đồng). */
export interface SaasPnlEntry {
  dataStatus: BlockDataStatus;
  revenueVnd: number | null;
  costVnd: number | null;
  profitVnd: number | null;
  grossMarginPercent: number | null;
}

export interface SaasPillarMock {
  dataStatus: BlockDataStatus;
  portfolio: SaasPortfolioEntry;
  pnl: SaasPnlEntry;
  fallbackRevenueBillion: number;
  grossMarginPercent: number;
  customerGroups: {
    dataStatus: BlockDataStatus;
    current: number | null;
    newCount: number | null;
    renewed: number | null;
    churned: number | null;
    netRetentionPercent: number | null;
  };
  pricingTiers: SaasPricingTierSummary[];
  pricingStatus: BlockDataStatus;
}

export interface GeneralAmount<TCode extends string> {
  code: TCode;
  amountBillion: number | null;
}

export interface GeneralMonthlyRevenue {
  dataStatus: BlockDataStatus;
  labels: string[];
  projectBillion: number[];
  saasBillion: number[];
  otherBillion: number[];
  cumulativeBillion: number[];
}

/** Doanh thu đã nhập theo nguồn trong kỳ và tổng kỳ trước (đồng). */
export interface GeneralEnteredFinance {
  dataStatus: BlockDataStatus;
  projectAdjVnd: number | null;
  saasVnd: number | null;
  serviceVnd: number | null;
  otherVnd: number | null;
  prevEnteredTotalVnd: number | null;
  prevSaasMrrSumVnd: number | null;
}

export interface GeneralMockData {
  customers: { value: number; deltaPercent: number; dataStatus: BlockDataStatus };
  /** Tỷ lệ doanh thu lặp lại (SaaS, dịch vụ) và chênh lệch điểm %. */
  recurringRevenue: {
    percent: number | null;
    deltaPoints: number | null;
    dataStatus: BlockDataStatus;
  };
  enteredFinance: GeneralEnteredFinance;
  monthly: GeneralMonthlyRevenue;
  revenueMix: GeneralAmount<GeneralRevenueCode>[];
  revenueMixStatus: BlockDataStatus;
  contractMix: GeneralAmount<GeneralRevenueCode>[];
  contractMixStatus: BlockDataStatus;
  fieldGrowth: GeneralAmount<GeneralFieldCode>[];
  efficiency: {
    customerGrowthPercent: number;
    renewalRatePercent: number;
    leadConversionPercent: number;
    avgRevenuePerCustomerMillion: number;
  };
  projectPillar: ProjectPillarMock;
  saasPillar: SaasPillarMock;
}
