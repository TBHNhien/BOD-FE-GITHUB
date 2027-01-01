import type { UserSalutation } from "@/shared/types/user-salutation";
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "@/features/projects";

export type ProjectDashboardPeriodType = "Day" | "Month" | "Quarter" | "Year" | "Custom";

export type ProjectDashboardFeaturedTab =
  "ALL" | "IN_PROGRESS" | "COMPLETED" | "ACCEPTED" | "DELAYED";

export interface ProjectDashboardFilter {
  q?: string;
  periodType?: ProjectDashboardPeriodType;
  allTime?: boolean;
  year?: number;
  quarter?: number;
  month?: number;
  specificDay?: string;
  fromDate?: string;
  toDate?: string;
  industryId?: number;
  customerPartnerId?: number;
  /** Lọc theo tỉnh của khách hàng chính (chỉ có ý nghĩa với nhóm Chuyển đổi số). */
  provinceId?: number;
  managerUserId?: number;
  salesUserId?: number;
  /** Lọc một loại tiền; bỏ trống thì BE trả `MULTI` + `byCurrency` nếu có nhiều loại. */
  currency?: string;
  featuredTab?: ProjectDashboardFeaturedTab;
  featuredLimit?: number;
  /** `false` = mục Dự án, `true` = Chuyển đổi số Nhà nước (nhóm do cờ của khách hàng chính quyết định). */
  isDigitalTransformation?: boolean;
}

export interface ProjectDashboardPeriodInfo {
  periodType: string;
  fromDate: string | null;
  toDate: string | null;
  displayText: string;
}

export interface ProjectDashboardSummary {
  totalProjects: number;
  inProgressProjects: number;
  completedProjects: number;
  delayedProjects: number;
  plannedProjects: number;
  onHoldProjects: number;
  cancelledProjects: number;
  averageProfitMarginPercent: number | null;
}

export interface ProjectDashboardIndustryBreakdown {
  industryId: number | null;
  code: string;
  name: string;
  projectCount: number;
  percentage: number;
}

export interface ProjectDashboardProvinceCurrencyRevenue {
  currency: string;
  revenue: number | null;
  percentage: number | null;
}

/** Doanh thu ghi nhận theo tỉnh cho mục Chuyển đổi số (mỗi tỉnh 1 dòng từ BE). */
export interface ProjectDashboardProvinceRevenue {
  provinceId: number;
  provinceName: string;
  projectCount: number;
  projectPercentage?: number;
  revenue: number | null;
  percentage: number | null;
  byCurrency: ProjectDashboardProvinceCurrencyRevenue[];
}

/** Doanh thu ghi nhận theo lĩnh vực cho mục Chuyển đổi số (mỗi lĩnh vực 1 dòng từ BE). */
export interface ProjectDashboardIndustryRevenue {
  industryId: number | null;
  code: string;
  name: string;
  projectCount: number;
  revenue: number | null;
  percentage: number | null;
  byCurrency: ProjectDashboardProvinceCurrencyRevenue[];
}

/** Số dự án theo khách hàng chính; `customerPartnerId` null = chưa gán khách hàng (BE luôn để cuối). */
export interface ProjectDashboardCustomerBreakdown {
  customerPartnerId: number | null;
  name: string;
  projectCount: number;
  percentage: number;
}

export interface ProjectDashboardProgressPoint {
  label: string;
  year: number;
  month: number;
  plannedPercent: number | null;
  actualPercent: number | null;
}

export interface ProjectDashboardOverallProgress {
  averageActualProgressPercent: number | null;
  averagePlannedProgressPercent: number | null;
  variancePercent: number | null;
  monthlyPoints: ProjectDashboardProgressPoint[];
}

/**
 * P&L danh mục (FE_PROJECT_DASHBOARD_DATA_FIX_CONTRACT §1): mọi số lấy thẳng từ BE, FE không tự tính lại.
 * `null` = chưa có dữ liệu (khác `0`). Khi có nhiều loại tiền, `currency = "MULTI"`, các tổng là `null`
 * và số liệu nằm trong `byCurrency` — không cộng gộp các loại tiền.
 */
export interface ProjectDashboardFinancialGroup {
  /** `"MULTI"` khi danh mục có nhiều loại tiền. */
  currency: string;
  totalContractValue: number | null;
  totalRecognizedRevenue: number | null;
  totalCost: number | null;
  totalBudgetCost: number | null;
  grossProfit: number | null;
  grossMarginPercent: number | null;
  /** Số dự án trong kỳ chưa có doanh thu hoặc chi phí lũy kế; BE bỏ qua khi cộng tổng. */
  missingFinancialDataCount: number;
  /** Số Phase chưa kết thúc: tổng hiện tại có thể khác tổng biểu đồ theo tháng. */
  unassignedPhaseCount: number;
  /** `true` khi mọi dự án đều có đủ doanh thu và chi phí. */
  isComplete: boolean;
  marginProjectCount: number;
  missingMarginProjectCount: number;
  /** FE_PROJECT_RECEIPT_FINANCE_CONTRACT: số Phase còn ở mô hình tài chính cũ (số liệu đọc theo nguồn cũ). */
  legacyFinancePhaseCount?: number;
  /** Cơ sở doanh thu / nguồn chi phí BE dùng để tổng hợp; chỉ để nhận biết, FE không diễn giải lại. */
  revenueBasis?: string | null;
  costSource?: string | null;
  /** `false`: chưa có nguồn nhập chi phí theo tháng nên biểu đồ chỉ có các điểm có nguồn thật. */
  hasMonthlyCostSource?: boolean;
}

export interface ProjectDashboardFinancialOverview extends ProjectDashboardFinancialGroup {
  /** Có phần tử khi `currency = "MULTI"`, mỗi phần tử một loại tiền. */
  byCurrency: ProjectDashboardFinancialGroup[];
}

/** Một tháng của biểu đồ; `null` = tháng chưa tới hoặc chưa có số (không vẽ, không thay bằng 0). */
export interface ProjectDashboardFinancialTrendPoint {
  label: string;
  year: number;
  month: number;
  /** `true`: mỗi điểm là số LŨY KẾ tới `asOfDate` (gồm số trước năm đang xem) — không cộng các tháng. */
  isCumulative?: boolean;
  /** Cuối tháng, hoặc ngày chốt nếu tháng chưa kết thúc; tháng tương lai = null. */
  asOfDate?: string | null;
  revenue: number | null;
  cost: number | null;
  profit: number | null;
}

export interface ProjectDashboardScheduleHealthItem {
  scheduleStatus: ProjectScheduleStatus;
  count: number;
  percentage: number;
}

export interface ProjectDashboardScheduleHealth {
  totalProjects: number;
  onTrackCount: number;
  onTrackPercent: number;
  atRiskCount: number;
  atRiskPercent: number;
  delayedCount: number;
  delayedPercent: number;
  notAssessedCount: number;
  notAssessedPercent: number;
  items: ProjectDashboardScheduleHealthItem[];
}

export interface ProjectDashboardFeaturedIndustry {
  id: number;
  code: string;
  name: string;
}

export interface ProjectDashboardFeaturedProject {
  id: number;
  code: string;
  name: string;
  status: ProjectLifecycleStatus;
  scheduleStatus: ProjectScheduleStatus;
  customerPartnerId: number | null;
  customerName: string | null;
  logoFileId?: number | null;
  customerLogoFileId?: number | null;
  managerUserId: number | null;
  managerName: string | null;
  managerSalutation?: UserSalutation | null;
  primaryIndustryName: string | null;
  industries: ProjectDashboardFeaturedIndustry[];
  startDate: string | null;
  plannedEndDate: string | null;
  actualEndDate: string | null;
  progressPercent: number | null;
  contractValue: number | null;
  recognizedRevenue: number | null;
  totalCost: number | null;
  profit: number | null;
  profitMarginPercent: number | null;
  currency: string;
}

export interface ProjectDashboardFeaturedProjects {
  activeTab: ProjectDashboardFeaturedTab;
  allCount: number;
  inProgressCount: number;
  completedCount: number;
  delayedCount: number;
  items: ProjectDashboardFeaturedProject[];
}

export interface ProjectDashboardData {
  periodInfo: ProjectDashboardPeriodInfo;
  summary: ProjectDashboardSummary;
  industryBreakdown: ProjectDashboardIndustryBreakdown[];
  /** Ngành không loại trừ nhau nên luôn vẽ cột, không vẽ donut. */
  industryChartType?: "BAR";
  unassignedPhaseCount?: number;
  /** BE cũ chưa trả → không có trường này. */
  customerBreakdown?: ProjectDashboardCustomerBreakdown[];
  /** Chỉ có khi `isDigitalTransformation=true`: cơ cấu doanh thu theo tỉnh. */
  provinceRevenueBreakdown?: ProjectDashboardProvinceRevenue[] | null;
  /** Chỉ có khi `isDigitalTransformation=true`: cơ cấu doanh thu theo lĩnh vực. */
  industryRevenueBreakdown?: ProjectDashboardIndustryRevenue[] | null;
  overallProgress: ProjectDashboardOverallProgress;
  financialOverview: ProjectDashboardFinancialOverview;
  financialTrend: ProjectDashboardFinancialTrendPoint[];
  scheduleHealth: ProjectDashboardScheduleHealth;
  featuredProjects: ProjectDashboardFeaturedProjects;
}
