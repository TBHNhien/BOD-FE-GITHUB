import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { ExecutiveDashboardFilterParams } from "../types/dashboard.type";
import type { HrDashboardData } from "../types/hr.type";

export const getHrDashboard = (params: ExecutiveDashboardFilterParams, options?: RequestOptions) =>
  callApi<HrDashboardData>(ApiRouters.OVERVIEW.HR, params, "get", options);
