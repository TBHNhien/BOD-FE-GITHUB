import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getSaasCategoryById, getSaasCategoryList } from "../services/saas-category.service";
import type { SaasCategoryListParams } from "../types/saas-category.type";

export const saasCategoryKeys = {
  all: ["saas-categories"] as const,
  list: (params: SaasCategoryListParams) => [...saasCategoryKeys.all, "list", params] as const,
  detail: (id: string) => [...saasCategoryKeys.all, "detail", id] as const,
};

/** Thuê bao đang hiện tên danh mục — làm mới để nhãn không kẹt tên cũ. */
const CATEGORY_CONSUMER_ROOTS = [saasCategoryKeys.all, ["data-entry"]] as const;

export const refreshSaasCategoryConsumers = (queryClient: QueryClient) =>
  Promise.all(
    CATEGORY_CONSUMER_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );

export const saasCategoryQueries = {
  list: (params: SaasCategoryListParams) =>
    queryOptions({
      queryKey: saasCategoryKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getSaasCategoryList(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: saasCategoryKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getSaasCategoryById(id, { signal })),
    }),
};
