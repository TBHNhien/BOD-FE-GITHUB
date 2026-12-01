import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { PbPortfolioData, PbProjectDetail } from "../types/project-base.type";

export const getPbPortfolio = (options?: RequestOptions) =>
  callApi<PbPortfolioData>(ApiRouters.PROJECT_BASE.PORTFOLIO, undefined, "get", options);

export const getPbProjectDetail = (id: string, options?: RequestOptions) =>
  callApi<PbProjectDetail>(ApiRouters.PROJECT_BASE.DETAIL(id), undefined, "get", options);
