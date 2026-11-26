import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { productKeys } from "./product.queries";
import { getProductAiModels, getProductAiUsages } from "../services/product-ai.service";
import type {
  ProductAiModelFilterParams,
  ProductAiUsageFilterParams,
} from "../types/product-ai.type";

export const productAiKeys = {
  byProduct: (productId: string) => [...productKeys.detail(productId), "ai"] as const,
  models: (productId: string, params: ProductAiModelFilterParams) =>
    [...productAiKeys.byProduct(productId), "models", params] as const,
  usages: (productId: string, params: ProductAiUsageFilterParams) =>
    [...productAiKeys.byProduct(productId), "usages", params] as const,
};

export const productAiQueries = {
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
