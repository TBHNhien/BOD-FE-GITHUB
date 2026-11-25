import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "@/features/projects";

/** Chế độ kỳ trên header (UI chỉ hỗ trợ Quý / Năm). */
export type DashboardPeriod = "quarter" | "year";

export const DASHBOARD_PERIOD_TYPE = {
  Day: 1,
  Month: 2,
  Quarter: 3,
  Year: 4,
  Custom: 5,
} as const;

export type DashboardPeriodTypeValue =
  (typeof DASHBOARD_PERIOD_TYPE)[keyof typeof DASHBOARD_PERIOD_TYPE];

/** Tham số lọc gửi lên BE (PascalCase do BE nhận, FE build ở service). */
export interface ExecutiveDashboardFilterParams {
  periodType?: DashboardPeriodTypeValue | number;
  fromDate?: string;
  toDate?: string;
  specificDay?: string;
  month?: number;
  quarter?: number;
  year?: number;
}

export interface DashboardPeriodInfo {
  periodType: string;
  fromDate: string;
  toDate: string;
  compareFromDate: string;
  compareToDate: string;
  displayText: string;
}

// ===== Screen 1: Overview =====
export interface FinancialPerformance {
  revenue: number;
  revenueGrowthPercent: number;
  cost: number;
  costRatioPercent: number;
  pnl: number;
  pnlGrowthPercent: number;
  currency: string;
}

export interface ProfitMargin {
  netMarginPercent: number;
  annualTargetMarginPercent: number;
  exceedTargetPoints: number;
  grossProfit: number;
  operatingCost: number;
  netProfit: number;
  currency: string;
}

export interface FinancialTrendPoint {
  label: string;
  revenue: number;
  cost: number;
  pnl: number;
}

export interface ProjectsKpi {
  activeCount: number;
  onScheduleCount: number;
  addedComparedToLastPeriod: number;
}

export interface SaasProductsKpi {
  totalCount: number;
  revenueGeneratingCount: number;
  growthPercent: number;
}

export interface PartnersKpi {
  totalCount: number;
  newInPeriodCount: number;
  addedComparedToLastPeriod: number;
}

export interface ExecutiveOverviewData {
  periodInfo: DashboardPeriodInfo;
  financialPerformance: FinancialPerformance;
  profitMargin: ProfitMargin;
  monthlyTrend: FinancialTrendPoint[];
  projectsKpi: ProjectsKpi;
  saasProductsKpi: SaasProductsKpi;
  partnersKpi: PartnersKpi;
}

// ===== Screen 2: Portfolio =====
export interface ProjectPortfolioSummary {
  totalPipelineRevenue: number;
  acceptedRevenue: number;
  atRiskCount: number;
  delayedCount: number;
  onTrackCount: number;
  notAssessedCount: number;
  highRiskCount: number;
  totalProjectCount: number;
  currency: string;
}

export interface ProjectPortfolioItem {
  id: number;
  code: string;
  name: string;
  industryName: string;
  contractRevenue: number;
  progressPercent: number;
  scheduleStatus: ProjectScheduleStatus;
  status: ProjectLifecycleStatus;
  startDate: string;
}

export interface SaasProductItem {
  id: number;
  code: string;
  name: string;
  arr: number;
  growthPercent: number;
  customerCount: number;
}

export interface FeaturedPartner {
  id: number;
  code: string;
  name: string;
  partnerType: string;
  linkedProjectCount: number;
}

export interface EcosystemCoverage {
  coveredIndustries: number;
  totalIndustries: number;
  ratioText: string;
  coveragePercent: number;
}

export interface ExecutivePortfolioData {
  periodInfo: DashboardPeriodInfo;
  summary: ProjectPortfolioSummary;
  projects: ProjectPortfolioItem[];
  saasProducts: SaasProductItem[];
  featuredPartners: FeaturedPartner[];
  ecosystemCoverage: EcosystemCoverage;
}
