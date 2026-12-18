import { getProductDocuments } from "../services/product-document.service";
import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getIndustryOptions,
  getProductAnalytics,
  getProductById,
  getProductLookups,
  getProductOwnerOptions,
  getProducts,
} from "../services/product.service";
import type { ProductFilterParams, ProductListResult } from "../types/product.type";
import type { ProductAnalyticsFilterParams } from "../types/product-analytics.type";

export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (params: ProductFilterParams) => [...productKeys.lists(), params] as const,
  analyticsAll: () => [...productKeys.all, "analytics"] as const,
  analytics: (params: ProductAnalyticsFilterParams) =>
    [...productKeys.analyticsAll(), params] as const,
  lookups: () => [...productKeys.all, "lookups"] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  documents: (id: string) => [...productKeys.all, "documents", id] as const,
  owners: () => [...productKeys.all, "owners"] as const,
  options: () => [...productKeys.all, "options"] as const,
  industries: () => ["industries"] as const,
};

const OPTION_PAGE_SIZE = 10;

const nextPageOf = (last: ProductListResult): number | undefined =>
  last.page < last.totalPages ? last.page + 1 : undefined;

export const productQueries = {
  documents: (id: string) =>
    queryOptions({
      queryKey: productKeys.documents(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProductDocuments(id, undefined, { signal })),
    }),
  list: (params: ProductFilterParams) =>
    queryOptions({
      queryKey: productKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProducts(params, { signal })),
    }),

  /** Mỗi trang 10 dòng. Dropdown cuộn để lấy trang sau. */
  options: () =>
    infiniteQueryOptions({
      queryKey: productKeys.options(),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getProducts({ page: pageParam, pageSize: OPTION_PAGE_SIZE }, { signal }),
        ),
      getNextPageParam: nextPageOf,
      staleTime: 5 * 60 * 1000,
    }),

  analytics: (params: ProductAnalyticsFilterParams) =>
    queryOptions({
      queryKey: productKeys.analytics(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProductAnalytics(params, { signal })),
    }),

  lookups: () =>
    queryOptions({
      queryKey: productKeys.lookups(),
      queryFn: async ({ signal }) => unwrapApiResult(await getProductLookups({ signal })),
      staleTime: 5 * 60 * 1000,
    }),

  detail: (id: string) =>
    queryOptions({
      queryKey: productKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProductById(id, { signal })),
    }),

  owners: () =>
    queryOptions({
      queryKey: productKeys.owners(),
      queryFn: async ({ signal }) => unwrapApiResult(await getProductOwnerOptions({ signal })),
      staleTime: 5 * 60 * 1000,
    }),

  industries: () =>
    queryOptions({
      queryKey: productKeys.industries(),
      queryFn: async ({ signal }) => unwrapApiResult(await getIndustryOptions({ signal })),
      staleTime: 5 * 60 * 1000,
    }),
};
