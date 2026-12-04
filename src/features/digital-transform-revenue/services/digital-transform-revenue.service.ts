import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { ApiResponse, PaginatedData } from "@/shared/types/api.type";
import type {
  DxRevenueBatchPayload,
  DxRevenueBatchResult,
  DxRevenueCreatedResult,
  DxRevenueItem,
  DxRevenueListParams,
  DxRevenuePeriodParams,
  DxRevenueSummary,
  DxRevenueUpsertPayload,
  ProvinceOption,
} from "../types/digital-transform-revenue.type";

const toQueryString = (params: object): string => {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    sp.set(key, String(value));
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
};

export const digitalTransformRevenueService = {
  getProvinces: async (options?: {
    signal?: AbortSignal;
  }): Promise<ApiResponse<ProvinceOption[]>> => {
    const res = await callApi<PaginatedData<ProvinceOption>>(
      `${ApiRouters.PROVINCES.ROOT}?page=1&pageSize=100`,
      undefined,
      "get",
      options,
    );
    return {
      ...res,
      data: Array.isArray(res.data?.items) ? res.data.items : [],
    };
  },

  getSummary: (
    params: DxRevenuePeriodParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<DxRevenueSummary>> =>
    callApi<DxRevenueSummary>(
      `${ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.SUMMARY}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getList: (
    params: DxRevenueListParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<DxRevenueItem[]>> =>
    callApi<DxRevenueItem[]>(
      `${ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.ROOT}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getDetail: (
    id: string | number,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<DxRevenueItem>> =>
    callApi<DxRevenueItem>(
      ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.DETAIL(id),
      undefined,
      "get",
      options,
    ),

  create: (payload: DxRevenueUpsertPayload): Promise<ApiResponse<DxRevenueCreatedResult>> =>
    callApi<DxRevenueCreatedResult>(
      ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.ROOT,
      payload,
      "post",
    ),

  update: (id: string | number, payload: DxRevenueUpsertPayload): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.DETAIL(id), payload, "put"),

  batchUpsert: (payload: DxRevenueBatchPayload): Promise<ApiResponse<DxRevenueBatchResult>> =>
    callApi<DxRevenueBatchResult>(ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.BATCH, payload, "put"),

  remove: (id: string | number): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.DIGITAL_TRANSFORMATION_REVENUES.DETAIL(id), undefined, "delete"),
};
