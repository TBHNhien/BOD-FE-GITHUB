import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getIndustryById, getIndustryList } from "../services/industry.service";
import type { IndustryListParams } from "../types/industry.type";

export const industryKeys = {
  /** Cùng gốc với key options của Product (`["industries"]`) để làm mới cả hai. */
  all: ["industries"] as const,
  lists: () => [...industryKeys.all, "management"] as const,
  list: (params: IndustryListParams) => [...industryKeys.lists(), params] as const,
  details: () => [...industryKeys.all, "detail"] as const,
  detail: (id: string) => [...industryKeys.details(), id] as const,
};

/**
 * Lĩnh vực xuất hiện trong lookups/list/detail của Dự án và Sản phẩm — sau khi ghi danh mục
 * phải tải lại để không hiển thị/gửi lại ID đã xoá. Form đang sửa giữ giá trị nhờ `keepDirtyValues`.
 */
const INDUSTRY_CONSUMER_ROOTS = [industryKeys.all, ["projects"], ["products"]] as const;

export const refreshIndustryConsumers = (queryClient: QueryClient) =>
  Promise.all(
    INDUSTRY_CONSUMER_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );

export const industryQueries = {
  list: (params: IndustryListParams) =>
    queryOptions({
      queryKey: industryKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getIndustryList(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: industryKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getIndustryById(id, { signal })),
    }),
};
