import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getExecutiveCustomerSegments,
  getExecutiveOverview,
  getExecutivePortfolio,
  getExecutiveProjectRevenueCosts,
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
  projectRevenueCosts: (year: number) =>
    [...dashboardKeys.all, "project-revenue-costs", year] as const,
};

export const dashboardQueries = {
  overview: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: dashboardKeys.overview(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveOverview(params, { signal })),
    }),
  portfolio: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: dashboardKeys.portfolio(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutivePortfolio(params, { signal })),
    }),
  customerSegments: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: dashboardKeys.customerSegments(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveCustomerSegments(params, { signal })),
    }),
  projectRevenueCosts: (year: number) =>
    queryOptions({
      queryKey: dashboardKeys.projectRevenueCosts(year),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveProjectRevenueCosts(year, { signal })),
    }),
};
