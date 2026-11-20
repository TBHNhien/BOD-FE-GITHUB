import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getIndustryOptions,
  getProductById,
  getProductOwnerOptions,
  getProducts,
} from "../services/product.service";
import type { ProductFilterParams } from "../types/product.type";

export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (params: ProductFilterParams) => [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  owners: () => [...productKeys.all, "owners"] as const,
  industries: () => ["industries"] as const,
};

export const productQueries = {
  list: (params: ProductFilterParams) =>
    queryOptions({
      queryKey: productKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProducts(params, { signal })),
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
