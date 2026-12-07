import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  SaasCategoryListParams,
  SaasCategoryRecord,
  SaasCategoryWritePayload,
} from "../types/saas-category.type";

export const getSaasCategoryList = (params: SaasCategoryListParams, options?: RequestOptions) =>
  callApi<SaasCategoryRecord[]>(ApiRouters.SAAS_CATEGORIES.ROOT, params, "get", options);

export const getSaasCategoryById = (id: string | number, options?: RequestOptions) =>
  callApi<SaasCategoryRecord>(ApiRouters.SAAS_CATEGORIES.DETAIL(id), undefined, "get", options);

export const createSaasCategory = (payload: SaasCategoryWritePayload) =>
  callApi<SaasCategoryRecord>(ApiRouters.SAAS_CATEGORIES.ROOT, payload, "post");

export const updateSaasCategory = (id: string | number, payload: SaasCategoryWritePayload) =>
  callApi<SaasCategoryRecord>(ApiRouters.SAAS_CATEGORIES.DETAIL(id), payload, "put");

export const deleteSaasCategory = (id: string | number) =>
  callApi<null>(ApiRouters.SAAS_CATEGORIES.DETAIL(id), undefined, "delete");
