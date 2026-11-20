import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  PartnerDetail,
  PartnerFilterOption,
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

interface FilterOptionPage {
  items: PartnerFilterOption[];
}

/**
 * Lựa chọn bộ lọc Sản phẩm/Dự án (tối đa 100 bản ghi đầu theo mặc định BE).
 * Cần `Product.ReadAll` / `Project.ReadAll` — UI ẩn bộ lọc khi thiếu quyền.
 */
export const getProductFilterOptions = (options?: RequestOptions) =>
  callApi<FilterOptionPage>(ApiRouters.PRODUCTS.ROOT, { page: 1, pageSize: 100 }, "get", options);

export const getProjectFilterOptions = (options?: RequestOptions) =>
  callApi<FilterOptionPage>(ApiRouters.PROJECTS.ROOT, { page: 1, pageSize: 100 }, "get", options);
