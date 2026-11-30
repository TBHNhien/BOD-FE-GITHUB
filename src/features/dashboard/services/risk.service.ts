import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { RiskOverviewData } from "../types/risk.type";

export const getRiskOverview = (options?: RequestOptions) =>
  callApi<RiskOverviewData>(ApiRouters.OVERVIEW.RISK, undefined, "get", options);
