import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getAiBudgetOverview,
  getAiProductUsageDetail,
  getAiProductUsageList,
  getAiProviderUsage,
  getAiUsageOverview,
} from "../services/ai-usage.service";
import type { AiUsageFilterParams } from "../types/ai-usage.type";

export const aiUsageKeys = {
  all: ["ai-usage"] as const,
  overview: (params: AiUsageFilterParams) => [...aiUsageKeys.all, "overview", params] as const,
  products: (params: AiUsageFilterParams) => [...aiUsageKeys.all, "products", params] as const,
  productDetail: (productId: string, params: AiUsageFilterParams) =>
    [...aiUsageKeys.all, "product-detail", productId, params] as const,
  providers: (params: AiUsageFilterParams) => [...aiUsageKeys.all, "providers", params] as const,
  budgets: (params: Pick<AiUsageFilterParams, "q">) =>
    [...aiUsageKeys.all, "budgets", params] as const,
};

/** Ngân sách thay đổi ảnh hưởng mọi màn AI (trạng thái, dự báo) — làm mới toàn bộ nhánh. */
export const refreshAiUsage = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({ queryKey: aiUsageKeys.all });

export const aiUsageQueries = {
  overview: (params: AiUsageFilterParams) =>
    queryOptions({
      queryKey: aiUsageKeys.overview(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAiUsageOverview(params, { signal })),
    }),
  products: (params: AiUsageFilterParams) =>
    queryOptions({
      queryKey: aiUsageKeys.products(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getAiProductUsageList(params, { signal })),
    }),
  productDetail: (productId: string, params: AiUsageFilterParams) =>
    queryOptions({
      queryKey: aiUsageKeys.productDetail(productId, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getAiProductUsageDetail(productId, params, { signal })),
    }),
  providers: (params: AiUsageFilterParams) =>
    queryOptions({
      queryKey: aiUsageKeys.providers(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAiProviderUsage(params, { signal })),
    }),
  budgets: (params: Pick<AiUsageFilterParams, "q">) =>
    queryOptions({
      queryKey: aiUsageKeys.budgets(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAiBudgetOverview(params, { signal })),
    }),
};
