import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getSaasPortfolio, getSaasProductOverview } from "../services/saas.service";
import type { SaasPeriodQueryParams } from "../types/saas.type";

export const saasKeys = {
  all: ["saas"] as const,
  portfolio: (params: SaasPeriodQueryParams) => [...saasKeys.all, "portfolio", params] as const,
  productOverview: (productId: string | number, params: SaasPeriodQueryParams) =>
    [...saasKeys.all, "product-overview", String(productId), params] as const,
};

export const saasQueries = {
  portfolio: (params: SaasPeriodQueryParams) =>
    queryOptions({
      queryKey: saasKeys.portfolio(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getSaasPortfolio(params, { signal })),
      staleTime: 60_000,
      placeholderData: keepPreviousData,
    }),

  productOverview: (productId: string | number, params: SaasPeriodQueryParams) =>
    queryOptions({
      queryKey: saasKeys.productOverview(productId, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getSaasProductOverview(productId, params, { signal })),
      staleTime: 60_000,
      placeholderData: keepPreviousData,
    }),
};
