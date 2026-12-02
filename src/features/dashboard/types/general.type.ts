/** Màn 1.5 — dữ liệu BỔ SUNG mà BE chưa trả (ảnh 5-TQ-ref); mock BFF `/api/mock/overview/general`. */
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
  customerCount: number;
  revenueSharePercent: number;
}

export interface SaasPillarMock {
  fallbackRevenueBillion: number;
  grossMarginPercent: number;
  customerGroups: {
    current: number;
    newCount: number;
    renewed: number;
    churned: number;
    netRetentionPercent: number;
  };
  pricingTiers: SaasPricingTierSummary[];
}

export interface GeneralAmount<TCode extends string> {
  code: TCode;
  amountBillion: number;
}

export interface GeneralMonthlyRevenue {
  labels: string[];
  projectBillion: number[];
  saasBillion: number[];
  otherBillion: number[];
  cumulativeBillion: number[];
}

export interface GeneralMockData {
  customers: { value: number; deltaPercent: number };
  /** Tỷ lệ doanh thu lặp lại (SaaS, dịch vụ) và chênh lệch điểm %. */
  recurringRevenue: { percent: number; deltaPoints: number };
  monthly: GeneralMonthlyRevenue;
  revenueMix: GeneralAmount<GeneralRevenueCode>[];
  contractMix: GeneralAmount<GeneralRevenueCode>[];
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
