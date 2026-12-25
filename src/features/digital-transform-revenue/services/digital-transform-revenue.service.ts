import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { ApiResponse, PaginatedData } from "@/shared/types/api.type";
import type {
  DigitalTransformationProvinceConfigItem,
  UpdateDigitalTransformationProvincesRequest,
  DxProjectItem,
  DxRevenueListParams,
  DxRevenuePeriodParams,
  DxRevenueSummary,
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
  getProvinceConfig: (options?: { signal?: AbortSignal }) =>
    callApi<DigitalTransformationProvinceConfigItem[]>(
      ApiRouters.DIGITAL_TRANSFORMATION.PROVINCES,
      undefined,
      "get",
      options,
    ),

  updateProvinceConfig: (body: UpdateDigitalTransformationProvincesRequest) =>
    callApi<DigitalTransformationProvinceConfigItem[]>(
      ApiRouters.DIGITAL_TRANSFORMATION.PROVINCES,
      body,
      "put",
    ),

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
      `${ApiRouters.DIGITAL_TRANSFORMATION.SUMMARY}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getList: (
    params: DxRevenueListParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<DxProjectItem[]>> =>
    callApi<DxProjectItem[]>(
      `${ApiRouters.DIGITAL_TRANSFORMATION.ROOT}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),
};
