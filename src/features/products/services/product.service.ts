import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { PartnerLinkWriteItem } from "@/features/partners";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  IndustryOption,
  ProductFilterParams,
  ProductListResult,
  ProductOwnerOptionsResult,
  ProductRecord,
  ProductUpsertPayload,
} from "../types/product.type";

export const getProducts = (params: ProductFilterParams, options?: RequestOptions) =>
  callApi<ProductListResult>(ApiRouters.PRODUCTS.ROOT, params, "get", options);

export const getProductById = (id: string | number, options?: RequestOptions) =>
  callApi<ProductRecord>(ApiRouters.PRODUCTS.DETAIL(id), undefined, "get", options);

export const createProduct = (payload: ProductUpsertPayload) =>
  callApi<null>(ApiRouters.PRODUCTS.ROOT, payload, "post");

export const updateProduct = (id: string | number, payload: ProductUpsertPayload) =>
  callApi<null>(ApiRouters.PRODUCTS.DETAIL(id), payload, "put");

/** PUT thay toàn bộ liên kết đối tác của sản phẩm — `[]` gỡ hết. Không đi kèm PUT sản phẩm. */
export const replaceProductPartners = (id: string | number, items: PartnerLinkWriteItem[]) =>
  callApi<null>(ApiRouters.PRODUCTS.PARTNERS(id), { items }, "put");

export const deleteProduct = (id: string | number) =>
  callApi<null>(ApiRouters.PRODUCTS.DETAIL(id), undefined, "delete");

export const getIndustryOptions = (options?: RequestOptions) =>
  callApi<IndustryOption[]>(ApiRouters.INDUSTRIES.ROOT, undefined, "get", options);

export const getProductOwnerOptions = (options?: RequestOptions) =>
  callApi<ProductOwnerOptionsResult>(ApiRouters.USERS.OPTIONS, undefined, "get", options);
