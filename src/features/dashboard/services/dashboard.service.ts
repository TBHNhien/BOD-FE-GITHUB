import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  ExecutiveCustomerSegmentsData,
  ExecutiveDashboardFilterParams,
  ExecutiveOverviewData,
  ExecutivePortfolioData,
  RevenueCostMonthsData,
} from "../types/dashboard.type";

/** BE nhận query PascalCase (PeriodType, Month, ...). Bỏ trường rỗng để kích hoạt default rules. */
const toBackendQuery = (
  params: ExecutiveDashboardFilterParams,
): Record<string, string | number> => {
  const query: Record<string, string | number> = {};
  if (params.periodType !== undefined) query.PeriodType = params.periodType;
  if (params.fromDate) query.FromDate = params.fromDate;
  if (params.toDate) query.ToDate = params.toDate;
  if (params.specificDay) query.SpecificDay = params.specificDay;
  if (params.month !== undefined) query.Month = params.month;
  if (params.quarter !== undefined) query.Quarter = params.quarter;
  if (params.year !== undefined) query.Year = params.year;
  return query;
};

export const getExecutiveOverview = (
  params: ExecutiveDashboardFilterParams,
  options?: RequestOptions,
) =>
  callApi<ExecutiveOverviewData>(
    ApiRouters.DASHBOARD.OVERVIEW,
    toBackendQuery(params),
    "get",
    options,
  );

export const getExecutiveCustomerSegments = (
  params: ExecutiveDashboardFilterParams,
  options?: RequestOptions,
) =>
  callApi<ExecutiveCustomerSegmentsData>(
    ApiRouters.DASHBOARD.CUSTOMER_SEGMENTS,
    toBackendQuery(params),
    "get",
    options,
  );

export const getExecutiveRevenueCostMonths = (year: number, options?: RequestOptions) =>
  callApi<RevenueCostMonthsData>(
    ApiRouters.DASHBOARD.REVENUE_COST_MONTHS,
    { year },
    "get",
    options,
  );

export const getExecutivePortfolio = (
  params: ExecutiveDashboardFilterParams,
  options?: RequestOptions,
) =>
  callApi<ExecutivePortfolioData>(
    ApiRouters.DASHBOARD.PORTFOLIO,
    {
      ...toBackendQuery(params),
      ...(params.isDigitalTransformation !== undefined
        ? { isDigitalTransformation: String(params.isDigitalTransformation) }
        : {}),
    },
    "get",
    options,
  );
