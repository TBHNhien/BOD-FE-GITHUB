import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { parseAsUrlDate } from "@/shared/utils/url-parsers";

export const productAiSearchParsers = {
  from: parseAsUrlDate,
  to: parseAsUrlDate,
  aiModel: parseAsString,
  q: parseAsString,
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export type ProductAiSearchParams = {
  from: string | null;
  to: string | null;
  aiModel: string | null;
  q: string | null;
};

export interface ProductAiPeriodRange {
  fromDate: string;
  toDate: string;
}

/**
 * Kỳ lọc URL chỉ có hiệu lực khi đủ cả hai đầu mút. Khi trống, tab dùng
 * `periodInfo` của analytics (BE mặc định) để mọi khối cùng một kỳ.
 */
export const useProductAiSearchParams = () => {
  const [params, setParams] = useQueryStates(productAiSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const urlPeriod: ProductAiPeriodRange | null =
    params.from && params.to ? { fromDate: params.from, toDate: params.to } : null;

  const setFilters = (next: Partial<ProductAiSearchParams>) => void setParams({ ...next, page: 1 });

  return {
    params,
    setParams,
    setFilters,
    urlPeriod,
    aiModelId: params.aiModel ?? undefined,
    search: params.q?.trim() || undefined,
    page: params.page,
    pageSize: params.pageSize,
  };
};
