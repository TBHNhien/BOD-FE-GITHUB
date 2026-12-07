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
  managerUserId?: number;
  salesUserId?: number;
  featuredTab?: ProjectDashboardFeaturedTab;
  featuredLimit?: number;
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
  averageProfitMarginPercent: number;
}

export interface ProjectDashboardIndustryBreakdown {
  industryId: number | null;
  code: string;
  name: string;
  projectCount: number;
  percentage: number;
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
  plannedPercent: number;
  actualPercent: number;
}

export interface ProjectDashboardOverallProgress {
  averageActualProgressPercent: number;
  averagePlannedProgressPercent: number;
  variancePercent: number;
  monthlyPoints: ProjectDashboardProgressPoint[];
}

export interface ProjectDashboardFinancialOverview {
  totalContractValue: number | null;
  totalRecognizedRevenue: number | null;
  totalCost: number | null;
  totalBudgetCost?: number | null;
  grossProfit: number | null;
  grossMarginPercent: number | null;
  currency: string;
  /** Số dự án trong kỳ chưa có doanh thu + chi phí lũy kế; BE bỏ qua khi cộng tổng. */
  missingFinancialDataCount: number;
}

export interface ProjectDashboardFinancialTrendPoint {
  label: string;
  year: number;
  month: number;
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
  managerUserId: number | null;
  managerName: string | null;
  primaryIndustryName: string | null;
  industries: ProjectDashboardFeaturedIndustry[];
  startDate: string | null;
  plannedEndDate: string | null;
  actualEndDate: string | null;
  progressPercent: number;
  contractValue: number;
  recognizedRevenue: number;
  totalCost: number;
  profit: number;
  profitMarginPercent: number;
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
  overallProgress: ProjectDashboardOverallProgress;
  financialOverview: ProjectDashboardFinancialOverview;
  financialTrend: ProjectDashboardFinancialTrendPoint[];
  scheduleHealth: ProjectDashboardScheduleHealth;
  featuredProjects: ProjectDashboardFeaturedProjects;
}
