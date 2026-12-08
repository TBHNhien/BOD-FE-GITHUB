import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getPartnerById,
  getPartners,
  getProductFilterOptions,
  getProjectFilterOptions,
} from "../services/partner.service";
import type { PartnerListParams, PartnerListResult } from "../types/partner.type";

const OPTION_PAGE_SIZE = 10;
/** Dropdown tải 10 dòng mỗi lần, cuộn xuống để lấy trang sau. */
const ACTIVE_OPTION_PAGE_SIZE = 10;

export const partnerKeys = {
  all: ["partners"] as const,
  lists: () => [...partnerKeys.all, "list"] as const,
  list: (params: PartnerListParams) => [...partnerKeys.lists(), params] as const,
  details: () => [...partnerKeys.all, "detail"] as const,
  detail: (id: string) => [...partnerKeys.details(), id] as const,
  options: (q: string) => [...partnerKeys.all, "options", q] as const,
  activeOptions: () => [...partnerKeys.all, "active-options"] as const,
  productFilterOptions: () => [...partnerKeys.all, "filter-products"] as const,
  projectFilterOptions: () => [...partnerKeys.all, "filter-projects"] as const,
};

const nextPageOf = (last: PartnerListResult): number | undefined =>
  last.page < last.totalPages ? last.page + 1 : undefined;

export const partnerQueries = {
  productFilterOptions: () =>
    queryOptions({
      queryKey: partnerKeys.productFilterOptions(),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProductFilterOptions({ signal })).items,
      staleTime: 60_000,
    }),

  projectFilterOptions: () =>
    queryOptions({
      queryKey: partnerKeys.projectFilterOptions(),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectFilterOptions({ signal })).items,
      staleTime: 60_000,
    }),

  list: (params: PartnerListParams) =>
    queryOptions({
      queryKey: partnerKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getPartners(params, { signal })),
    }),

  detail: (id: string) =>
    queryOptions({
      queryKey: partnerKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getPartnerById(id, { signal })),
    }),

  /** Đối tác ACTIVE, sắp theo tên. Mỗi trang 10 dòng, dropdown cuộn để lấy trang sau. */
  activeOptions: () =>
    infiniteQueryOptions({
      queryKey: partnerKeys.activeOptions(),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getPartners(
            {
              page: pageParam,
              pageSize: ACTIVE_OPTION_PAGE_SIZE,
              status: "ACTIVE",
              sortBy: "name",
              sortDir: "asc",
            },
            { signal },
          ),
        ),
      getNextPageParam: nextPageOf,
      staleTime: 30_000,
    }),

  /** Nguồn chọn đối tác khi gắn vào Dự án/Sản phẩm — cần `Partner.ReadAll`, tìm bằng `q`. */
  options: (q: string) =>
    infiniteQueryOptions({
      queryKey: partnerKeys.options(q),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getPartners(
            {
              q: q || undefined,
              page: pageParam,
              pageSize: OPTION_PAGE_SIZE,
              sortBy: "name",
              sortDir: "asc",
            },
            { signal },
          ),
        ),
      getNextPageParam: nextPageOf,
      staleTime: 30_000,
    }),
};
