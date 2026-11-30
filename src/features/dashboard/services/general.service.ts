import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { ExecutiveDashboardFilterParams } from "../types/dashboard.type";
import type { GeneralMockData } from "../types/general.type";

export const getGeneralMock = (params: ExecutiveDashboardFilterParams, options?: RequestOptions) =>
  callApi<GeneralMockData>(ApiRouters.OVERVIEW.GENERAL, params, "get", options);
