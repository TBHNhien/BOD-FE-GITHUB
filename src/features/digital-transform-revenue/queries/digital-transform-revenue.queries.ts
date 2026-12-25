import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { digitalTransformRevenueService } from "../services/digital-transform-revenue.service";
import type {
  DxRevenueListParams,
  DxRevenuePeriodParams,
} from "../types/digital-transform-revenue.type";

export const dxRevenueKeys = {
  all: ["digital-transform-revenue"] as const,
  provinces: () => [...dxRevenueKeys.all, "provinces"] as const,
  provinceConfig: () => [...dxRevenueKeys.all, "province-config"] as const,
  summaryRoot: () => [...dxRevenueKeys.all, "summary"] as const,
  summary: (params: DxRevenuePeriodParams) => [...dxRevenueKeys.summaryRoot(), params] as const,
  listRoot: () => [...dxRevenueKeys.all, "list"] as const,
  list: (params: DxRevenueListParams) => [...dxRevenueKeys.listRoot(), params] as const,
};

export const dxRevenueQueries = {
  provinceConfig: () =>
    queryOptions({
      queryKey: dxRevenueKeys.provinceConfig(),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await digitalTransformRevenueService.getProvinceConfig({ signal })),
      refetchOnMount: "always",
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    }),

  provinces: () =>
    queryOptions({
      queryKey: dxRevenueKeys.provinces(),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await digitalTransformRevenueService.getProvinces({ signal })),
      staleTime: 30 * 60_000,
    }),

  summary: (params: DxRevenuePeriodParams) =>
    queryOptions({
      queryKey: dxRevenueKeys.summary(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await digitalTransformRevenueService.getSummary(params, { signal })),
      staleTime: 60_000,
      placeholderData: keepPreviousData,
    }),

  list: (params: DxRevenueListParams) =>
    queryOptions({
      queryKey: dxRevenueKeys.list(params),
      queryFn: async ({ signal }) => {
        const data = unwrapApiResult(
          await digitalTransformRevenueService.getList(params, { signal }),
        );
        return Array.isArray(data) ? data : [];
      },
      staleTime: 30_000,
    }),
};
