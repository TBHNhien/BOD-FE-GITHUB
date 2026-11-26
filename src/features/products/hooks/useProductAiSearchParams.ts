import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { parseAsUrlDate } from "@/shared/utils/url-parsers";
import type {
  ProductAiModelFilterParams,
  ProductAiUsageFilterParams,
} from "../types/product-ai.type";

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

export const useProductAiSearchParams = () => {
  const [params, setParams] = useQueryStates(productAiSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const modelFilterParams: ProductAiModelFilterParams = {
    fromDate: params.from ?? undefined,
    toDate: params.to ?? undefined,
  };

  const usageFilterParams: ProductAiUsageFilterParams = {
    aiModelId: params.aiModel ?? undefined,
    search: params.q?.trim() || undefined,
    fromDate: params.from ?? undefined,
    toDate: params.to ?? undefined,
    page: params.page,
    pageSize: params.pageSize,
  };

  const setFilters = (next: Partial<ProductAiSearchParams>) => void setParams({ ...next, page: 1 });

  return {
    params,
    setParams,
    setFilters,
    modelFilterParams,
    usageFilterParams,
  };
};
