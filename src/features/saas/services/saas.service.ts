import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  SaasPeriodQueryParams,
  SaasPortfolioResponse,
  SaasProductOverviewResponse,
} from "../types/saas.type";

const toQueryParams = (params: SaasPeriodQueryParams): Record<string, string | number> => {
  const query: Record<string, string | number> = {
    periodType: params.periodType,
    year: params.year,
  };
  if (params.periodType === "Month" && params.month !== undefined) {
    query.month = params.month;
  }
  if (params.asOfDate) query.asOfDate = params.asOfDate;
  if (params.currency) query.currency = params.currency;
  return query;
};

export const getSaasPortfolio = (params: SaasPeriodQueryParams, options?: RequestOptions) =>
  callApi<SaasPortfolioResponse>(ApiRouters.SAAS.PORTFOLIO, toQueryParams(params), "get", options);

export const getSaasProductOverview = (
  productId: string | number,
  params: SaasPeriodQueryParams,
  options?: RequestOptions,
) =>
  callApi<SaasProductOverviewResponse>(
    ApiRouters.SAAS.PRODUCT_OVERVIEW(productId),
    toQueryParams(params),
    "get",
    options,
  );
