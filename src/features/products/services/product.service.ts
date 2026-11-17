import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { ProductFilterParams, SaasProductItem } from "../types/product.type";

export const getProducts = (params: ProductFilterParams, options?: RequestOptions) =>
  callApi<SaasProductItem[]>(ApiRouters.PRODUCTS.ROOT, params, "get", options);
