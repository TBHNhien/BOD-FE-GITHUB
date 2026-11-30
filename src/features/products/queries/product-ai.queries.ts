import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { productKeys } from "./product.queries";
import {
  getProductAiAnalytics,
  getProductAiModels,
  getProductAiUsages,
} from "../services/product-ai.service";
import type { ProductAiAnalyticsFilterParams } from "../types/product-ai-analytics.type";
import type {
  ProductAiModelFilterParams,
  ProductAiUsageFilterParams,
} from "../types/product-ai.type";

export const productAiKeys = {
  byProduct: (productId: string) => [...productKeys.detail(productId), "ai"] as const,
  analytics: (productId: string, params: ProductAiAnalyticsFilterParams) =>
    [...productAiKeys.byProduct(productId), "analytics", params] as const,
  models: (productId: string, params: ProductAiModelFilterParams) =>
    [...productAiKeys.byProduct(productId), "models", params] as const,
  usages: (productId: string, params: ProductAiUsageFilterParams) =>
    [...productAiKeys.byProduct(productId), "usages", params] as const,
};

export const productAiQueries = {
  analytics: (productId: string, params: ProductAiAnalyticsFilterParams) =>
    queryOptions({
      queryKey: productAiKeys.analytics(productId, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProductAiAnalytics(productId, params, { signal })),
    }),

  models: (productId: string, params: ProductAiModelFilterParams) =>
    queryOptions({
      queryKey: productAiKeys.models(productId, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProductAiModels(productId, params, { signal })),
    }),

  usages: (productId: string, params: ProductAiUsageFilterParams) =>
    queryOptions({
      queryKey: productAiKeys.usages(productId, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProductAiUsages(productId, params, { signal })),
    }),
};

/** Sau mọi thay đổi AI: làm mới số liệu tab AI và KPI/biểu đồ danh mục sản phẩm. */
export const invalidateProductAiData = (queryClient: QueryClient, productId: string) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: productAiKeys.byProduct(productId) }),
    queryClient.invalidateQueries({ queryKey: productKeys.analyticsAll() }),
  ]);
