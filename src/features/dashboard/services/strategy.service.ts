import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { StrategyOverviewData } from "../types/strategy.type";

export const getStrategyOverview = (options?: RequestOptions) =>
  callApi<StrategyOverviewData>(ApiRouters.OVERVIEW.STRATEGY, undefined, "get", options);
