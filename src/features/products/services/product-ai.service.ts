import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { PaginatedData, RequestOptions } from "@/shared/types/api.type";
import type {
  ProductAiAnalyticsFilterParams,
  ProductAiAnalyticsResponse,
} from "../types/product-ai-analytics.type";
import type {
  ProductAiModel,
  ProductAiModelFilterParams,
  ProductAiModelWritePayload,
  ProductAiUsage,
  ProductAiUsageFilterParams,
  ProductAiUsageWritePayload,
} from "../types/product-ai.type";

export const getProductAiAnalytics = (
  productId: string | number,
  params: ProductAiAnalyticsFilterParams,
  options?: RequestOptions,
) =>
  callApi<ProductAiAnalyticsResponse>(
    ApiRouters.PRODUCTS.AI_ANALYTICS(productId),
    params,
    "get",
    options,
  );

export const getProductAiModels = (
  productId: string | number,
  params: ProductAiModelFilterParams,
  options?: RequestOptions,
) => callApi<ProductAiModel[]>(ApiRouters.PRODUCTS.AI_MODELS(productId), params, "get", options);

export const createProductAiModel = (
  productId: string | number,
  payload: ProductAiModelWritePayload,
) => callApi<ProductAiModel>(ApiRouters.PRODUCTS.AI_MODELS(productId), payload, "post");

export const updateProductAiModel = (
  productId: string | number,
  aiModelId: string | number,
  payload: ProductAiModelWritePayload,
) => callApi<ProductAiModel>(ApiRouters.PRODUCTS.AI_MODEL(productId, aiModelId), payload, "put");

export const deleteProductAiModel = (productId: string | number, aiModelId: string | number) =>
  callApi<null>(ApiRouters.PRODUCTS.AI_MODEL(productId, aiModelId), undefined, "delete");

export const getProductAiUsages = (
  productId: string | number,
  params: ProductAiUsageFilterParams,
  options?: RequestOptions,
) =>
  callApi<PaginatedData<ProductAiUsage>>(
    ApiRouters.PRODUCTS.AI_USAGES(productId),
    params,
    "get",
    options,
  );

export const createProductAiUsage = (
  productId: string | number,
  payload: ProductAiUsageWritePayload,
) => callApi<ProductAiUsage>(ApiRouters.PRODUCTS.AI_USAGES(productId), payload, "post");

export const updateProductAiUsage = (
  productId: string | number,
  usageId: string | number,
  payload: ProductAiUsageWritePayload,
) => callApi<ProductAiUsage>(ApiRouters.PRODUCTS.AI_USAGE(productId, usageId), payload, "put");

export const deleteProductAiUsage = (productId: string | number, usageId: string | number) =>
  callApi<null>(ApiRouters.PRODUCTS.AI_USAGE(productId, usageId), undefined, "delete");
