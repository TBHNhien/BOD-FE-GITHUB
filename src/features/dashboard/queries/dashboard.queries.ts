import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getExecutiveCustomerSegments,
  getExecutiveOverview,
  getExecutivePortfolio,
  getExecutiveRevenueCostMonths,
} from "../services/dashboard.service";
import type { ExecutiveDashboardFilterParams } from "../types/dashboard.type";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  overview: (params: ExecutiveDashboardFilterParams) =>
    [...dashboardKeys.all, "overview", params] as const,
  portfolio: (params: ExecutiveDashboardFilterParams) =>
    [...dashboardKeys.all, "portfolio", params] as const,
  customerSegments: (params: ExecutiveDashboardFilterParams) =>
    [...dashboardKeys.all, "customer-segments", params] as const,
  revenueCostMonths: (year: number) => [...dashboardKeys.all, "revenue-cost-months", year] as const,
};

export const dashboardQueries = {
  overview: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: dashboardKeys.overview(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveOverview(params, { signal })),
      placeholderData: keepPreviousData,
    }),
  portfolio: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: dashboardKeys.portfolio(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutivePortfolio(params, { signal })),
      placeholderData: keepPreviousData,
    }),
  customerSegments: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: dashboardKeys.customerSegments(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveCustomerSegments(params, { signal })),
      placeholderData: keepPreviousData,
    }),
  revenueCostMonths: (year: number) =>
    queryOptions({
      queryKey: dashboardKeys.revenueCostMonths(year),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveRevenueCostMonths(year, { signal })),
      placeholderData: keepPreviousData,
    }),
};
