import { keepPreviousData, queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getAccountingDocumentCategories,
  getAccountingDocuments,
  getExecutiveAccountingDocuments,
} from "../services/accounting-document.service";
import type { AccountingDocumentListParams } from "../types/accounting-document.type";

export const accountingDocumentKeys = {
  all: ["accounting-documents"] as const,
  categories: (isActive?: boolean) =>
    [...accountingDocumentKeys.all, "categories", isActive ?? "all"] as const,
  list: (params: AccountingDocumentListParams) =>
    [...accountingDocumentKeys.all, "list", params] as const,
  executive: (year: number) => [...accountingDocumentKeys.all, "executive", year] as const,
};

/** Sửa hồ sơ hoặc danh mục đều đổi tên nhóm / danh sách ở cả trang nhập và widget Điều Hành. */
export const refreshAccountingDocuments = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({ queryKey: accountingDocumentKeys.all });

export const accountingDocumentQueries = {
  categories: (isActive?: boolean) =>
    queryOptions({
      queryKey: accountingDocumentKeys.categories(isActive),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getAccountingDocumentCategories({ isActive }, { signal })),
    }),
  list: (params: AccountingDocumentListParams) =>
    queryOptions({
      queryKey: accountingDocumentKeys.list(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getAccountingDocuments(params, { signal })),
    }),
  executive: (year: number) =>
    queryOptions({
      queryKey: accountingDocumentKeys.executive(year),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getExecutiveAccountingDocuments(year, { signal })),
      placeholderData: keepPreviousData,
    }),
};
