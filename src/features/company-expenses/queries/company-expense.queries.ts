import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getCompanyExpenseById,
  getCompanyExpenseList,
  getCompanyExpenseSummary,
} from "../services/company-expense.service";
import type { CompanyExpenseFilter, CompanyExpenseListParams } from "../types/company-expense.type";

export const companyExpenseKeys = {
  all: ["company-expenses"] as const,
  lists: () => [...companyExpenseKeys.all, "list"] as const,
  list: (params: CompanyExpenseListParams) => [...companyExpenseKeys.lists(), params] as const,
  summary: (filter: CompanyExpenseFilter) =>
    [...companyExpenseKeys.all, "summary", filter] as const,
  detail: (id: string) => [...companyExpenseKeys.all, "detail", id] as const,
};

/** Sau tạo/sửa/xoá: tải lại danh sách + tổng hợp (cả "Cơ cấu chi phí" ở Tổng quan dùng chung gốc key). */
export const refreshCompanyExpenses = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({ queryKey: companyExpenseKeys.all });

export const companyExpenseQueries = {
  list: (params: CompanyExpenseListParams) =>
    queryOptions({
      queryKey: companyExpenseKeys.list(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyExpenseList(params, { signal })),
    }),
  summary: (filter: CompanyExpenseFilter) =>
    queryOptions({
      queryKey: companyExpenseKeys.summary(filter),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyExpenseSummary(filter, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: companyExpenseKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getCompanyExpenseById(id, { signal })),
    }),
};
