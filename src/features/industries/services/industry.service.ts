import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  IndustryListParams,
  IndustryListResult,
  IndustryRecord,
  IndustryUpsertPayload,
} from "../types/industry.type";

export const getIndustryList = (params: IndustryListParams, options?: RequestOptions) =>
  callApi<IndustryListResult>(ApiRouters.INDUSTRIES.MANAGEMENT, params, "get", options);

export const getIndustryById = (id: string | number, options?: RequestOptions) =>
  callApi<IndustryRecord>(ApiRouters.INDUSTRIES.DETAIL(id), undefined, "get", options);

export const createIndustry = (payload: IndustryUpsertPayload) =>
  callApi<null>(ApiRouters.INDUSTRIES.ROOT, payload, "post");

export const updateIndustry = (id: string | number, payload: IndustryUpsertPayload) =>
  callApi<null>(ApiRouters.INDUSTRIES.DETAIL(id), payload, "put");

export const deleteIndustry = (id: string | number) =>
  callApi<null>(ApiRouters.INDUSTRIES.DETAIL(id), undefined, "delete");
