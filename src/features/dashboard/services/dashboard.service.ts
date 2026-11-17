import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { DashboardOverviewData, DashboardPeriod } from "../types/dashboard.type";

export const getDashboardOverview = (period: DashboardPeriod, options?: RequestOptions) =>
  callApi<DashboardOverviewData>(ApiRouters.DASHBOARD.OVERVIEW, { period }, "get", options);
