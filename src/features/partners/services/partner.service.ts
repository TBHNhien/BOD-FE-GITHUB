import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  PartnerDetail,
  PartnerListParams,
  PartnerListResult,
  PartnerUpsertPayload,
} from "../types/partner.type";

export const getPartners = (params: PartnerListParams, options?: RequestOptions) =>
  callApi<PartnerListResult>(ApiRouters.PARTNERS.ROOT, params, "get", options);

export const getPartnerById = (id: string | number, options?: RequestOptions) =>
  callApi<PartnerDetail>(ApiRouters.PARTNERS.DETAIL(id), undefined, "get", options);

export const createPartner = (payload: PartnerUpsertPayload) =>
  callApi<null>(ApiRouters.PARTNERS.ROOT, payload, "post");

export const updatePartner = (id: string | number, payload: PartnerUpsertPayload) =>
  callApi<null>(ApiRouters.PARTNERS.DETAIL(id), payload, "put");

export const deletePartner = (id: string | number) =>
  callApi<null>(ApiRouters.PARTNERS.DETAIL(id), undefined, "delete");
