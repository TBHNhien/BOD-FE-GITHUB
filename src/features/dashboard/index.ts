export { DashboardView } from "./views/DashboardView";
export { DashboardPeriodFilter } from "./components/DashboardPeriodFilter";
export {
  DASHBOARD_UI_PERIOD_VALUES,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
  type DashboardSearchParams,
} from "./hooks/useDashboardSearchParams";
export {
  canGoNextMonth,
  canGoNextQuarter,
  canGoNextYear,
  clampMonth,
  clampQuarter,
  getBusinessTodayParts,
  shiftMonth,
  shiftQuarter,
  type DashboardUiPeriod,
} from "./utils/dashboard-period.utils";
export type {
  BlockDataStatus,
  DashboardPeriod,
  ExecutiveDashboardFilterParams,
  ExecutiveOverviewData,
  ExecutiveCustomerSegmentsData,
  ExecutivePortfolioData,
  ProjectPortfolioItem,
  SaasProductItem,
  FeaturedPartner,
} from "./types/dashboard.type";
export { dashboardKeys, dashboardQueries } from "./queries/dashboard.queries";
export { HrView } from "./views/HrView";
export { GeneralView } from "./views/GeneralView";
export { ExecutiveDashboardSkeleton } from "./components/skeletons/ExecutiveDashboardSkeleton";
export { HrDashboardSkeleton } from "./components/skeletons/HrDashboardSkeleton";
export { GeneralDashboardSkeleton } from "./components/skeletons/GeneralDashboardSkeleton";
export type {
  AccountingBctcSnapshot,
  AccountingFundsSnapshot,
  EnteredCashflowSummary,
  EnteredFinanceRollup,
  EnteredSaasSummary,
  ExecutiveExtraData,
  ProfitabilitySnapshot,
  RevenueStructureItem,
} from "./types/executive.type";
export type {
  HrDashboardData,
  HrDepartment,
  HrPersonnelCostBreakdownItem,
  HrPersonnelCostSummary,
} from "./types/hr.type";
export { HrOrgChartCard } from "./components/hr/HrOrgChartCard";
export type {
  GeneralAmount,
  GeneralEnteredFinance,
  GeneralMockData,
  GeneralMonthlyRevenue,
  SaasPillarMock,
  SaasPnlEntry,
  SaasPortfolioEntry,
  SaasPricingTierSummary,
  SaasTopProductEntry,
} from "./types/general.type";

export { StructureDonutCard } from "./components/executive/StructureDonutCard";
export { StructureDonutCardSkeleton } from "./components/skeletons/StructureDonutCardSkeleton";
