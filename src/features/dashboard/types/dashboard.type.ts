import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "@/features/projects";

/** Chế độ kỳ trên header (Tháng / Quý / Năm). */
export type DashboardPeriod = "month" | "quarter" | "year";

/** Trạng thái dữ liệu của từng khối theo kỳ báo cáo: đủ tháng thật, một phần, hoặc chưa nhập. */
export type BlockDataStatus = "actual" | "partial" | "none";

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
  /** Bộ lọc nhóm dự án cho endpoint executive/portfolio. */
  isDigitalTransformation?: boolean;
}

export interface DashboardPeriodInfo {
  periodType: string;
  fromDate: string;
  toDate: string;
  compareFromDate: string;
  compareToDate: string;
  displayText: string;
}

// ===== Phân bổ khách hàng theo mảng (`/customer-segments`) =====
export type CustomerSegmentCode = "PROJECT" | "SAAS" | "DIGITAL_TRANSFORMATION";
/** `PROVINCE`: mảng Chuyển đổi số đếm số tỉnh có doanh thu, không phải số khách hàng. */
export type CustomerSegmentUnit = "CUSTOMER" | "PROVINCE";

export interface ExecutiveCustomerSegmentItem {
  segment: CustomerSegmentCode;
  label: string;
  count: number;
  /** % trên `totalCount`, BE đã làm tròn 1 chữ số. */
  percentage: number;
  unit: CustomerSegmentUnit;
}

export interface CustomerSegmentMonthlyPoint {
  month: number;
  label: string;
  projectCount: number;
  saasCount: number;
  digitalTransformationCount: number;
}

export interface ExecutiveCustomerSegmentsData {
  /** `null` khi không truyền kỳ lọc (toàn thời gian). */
  periodInfo: DashboardPeriodInfo | null;
  totalCount: number;
  /** Luôn đủ 3 phần tử theo thứ tự Dự án → SaaS → Chuyển đổi số. */
  segments: ExecutiveCustomerSegmentItem[];
  /** Chuỗi 12 tháng (T1–T12) của năm đang chọn cho biểu đồ 3 đường theo mảng. */
  monthlyTrend?: CustomerSegmentMonthlyPoint[];
}

/**
 * 12 tháng (đồng, số phát sinh): Tổng doanh thu nhập tay (tab Chi phí doanh nghiệp) + chi phí do BE tự tính
 * (Chi phí doanh nghiệp (không cộng giá vốn)) → 1.1 Doanh Thu Và Chi Phí; số dự án (Nhập số liệu → Tài chính)
 * → Phân hệ 2 Doanh Thu – Chi Phí – Lợi Nhuận.
 */
export interface RevenueCostMonthsData {
  year: number;
  months: {
    month: number;
    revenueTotal: number | null;
    costTotal: number | null;
    revenueProject: number | null;
    costProject: number | null;
  }[];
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
  /** Số dự án trong kỳ chưa có doanh thu + chi phí lũy kế (tính tại cuối kỳ); BE bỏ qua các dự án này khi cộng tổng. */
  missingFinancialDataCount: number;
  isComplete: boolean;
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

/** Nhân sự đồng bộ từ HR System. `lastSyncedAt = null` nghĩa là chưa đồng bộ lần nào. */
export interface HrKpi {
  totalActiveEmployees: number;
  newHiresInPeriod: number;
  resignationsInPeriod: number;
  lastSyncedAt: string | null;
}

export type ExecutiveRevenueSegmentKey =
  "PROJECT" | "SAAS" | "DIGITAL_TRANSFORMATION" | "TRAINING" | "OTHER";

export interface ExecutiveRevenueSegmentItem {
  key: ExecutiveRevenueSegmentKey;
  revenue: number;
  percentage: number;
}

export interface ExecutiveRevenueBySegment {
  totalRevenue: number;
  currency: string;
  items: ExecutiveRevenueSegmentItem[];
}

/** Hiệu Quả Tài Chính của cả kỳ lọc (đồng), BE tính sẵn: thuế = 20% tổng PnL tính thuế nhập tay của kỳ, tổng âm = 0. */
export interface ExecutiveFinancialEfficiency {
  revenue: number;
  cost: number;
  taxAmount: number;
  /** "MULTI" khi kỳ có nhiều loại tiền: BE trả mọi số bằng 0. */
  currency: string;
}

export interface ExecutiveOverviewData {
  periodInfo: DashboardPeriodInfo;
  financialPerformance: FinancialPerformance;
  profitMargin: ProfitMargin;
  revenueBySegment?: ExecutiveRevenueBySegment;
  /** Bản BE cũ chưa có trường này. */
  financialEfficiency?: ExecutiveFinancialEfficiency;
  monthlyTrend: FinancialTrendPoint[];
  projectsKpi: ProjectsKpi;
  saasProductsKpi: SaasProductsKpi;
  partnersKpi: PartnersKpi;
  /** BE mới trả; bản BE cũ chưa có trường này. */
  hrKpi?: HrKpi;
  /** Tổng giá trị dự kiến (đồng) của mọi Opty đang mở, không theo kỳ lọc; bản BE cũ chưa có trường này. */
  openOpportunityValue?: number;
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
