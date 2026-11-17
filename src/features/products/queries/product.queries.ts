import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getProducts } from "../services/product.service";
import type { ProductFilterParams } from "../types/product.type";

export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (params: ProductFilterParams) => [...productKeys.lists(), params] as const,
};

export const productQueries = {
  list: (params: ProductFilterParams) =>
    queryOptions({
      queryKey: productKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProducts(params, { signal })),
    }),
};
