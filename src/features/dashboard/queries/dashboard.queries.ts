import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getDashboardOverview } from "../services/dashboard.service";
import type { DashboardPeriod } from "../types/dashboard.type";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  overview: (period: DashboardPeriod) => [...dashboardKeys.all, "overview", period] as const,
};

export const dashboardQueries = {
  overview: (period: DashboardPeriod) =>
    queryOptions({
      queryKey: dashboardKeys.overview(period),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getDashboardOverview(period, { signal })),
    }),
};
