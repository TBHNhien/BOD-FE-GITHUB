import { keepPreviousData, queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getCompanyExpenseById,
  getCompanyExpenseList,
  getCompanyExpenseSummary,
} from "../services/company-expense.service";
import type {
  CompanyExpenseFilter,
  CompanyExpenseListParams,
  CompanyExpenseRecord,
} from "../types/company-expense.type";

export const companyExpenseKeys = {
  all: ["company-expenses"] as const,
  lists: () => [...companyExpenseKeys.all, "list"] as const,
  list: (params: CompanyExpenseListParams) => [...companyExpenseKeys.lists(), params] as const,
  yearMonths: (year: number) => [...companyExpenseKeys.all, "year-months", year] as const,
  summary: (filter: CompanyExpenseFilter) =>
    [...companyExpenseKeys.all, "summary", filter] as const,
  detail: (id: string) => [...companyExpenseKeys.all, "detail", id] as const,
};

/** Sau tạo/sửa/xoá: tải lại danh sách + tổng hợp (cả "Cơ cấu chi phí" ở Tổng quan dùng chung gốc key). */
export const refreshCompanyExpenses = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: companyExpenseKeys.all }),
    // Hiệu Quả Tài Chính lấy chi phí từ overview của BE.
    queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
  ]);

const fetchAllMonthRecords = async (
  year: number,
  signal?: AbortSignal,
): Promise<CompanyExpenseRecord[]> => {
  const pageSize = 100;
  let page = 1;
  let totalPages = 1;
  const items: CompanyExpenseRecord[] = [];
  while (page <= totalPages) {
    const data = unwrapApiResult(
      await getCompanyExpenseList({ year, periodType: "MONTH", page, pageSize }, { signal }),
    );
    items.push(...data.items);
    totalPages = Math.max(1, data.totalPages);
    page += 1;
  }
  return items;
};

export const companyExpenseQueries = {
  list: (params: CompanyExpenseListParams) =>
    queryOptions({
      queryKey: companyExpenseKeys.list(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyExpenseList(params, { signal })),
    }),
  yearMonths: (year: number) =>
    queryOptions({
      queryKey: companyExpenseKeys.yearMonths(year),
      queryFn: async ({ signal }) => fetchAllMonthRecords(year, signal),
      placeholderData: keepPreviousData,
    }),
  summary: (filter: CompanyExpenseFilter) =>
    queryOptions({
      queryKey: companyExpenseKeys.summary(filter),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyExpenseSummary(filter, { signal })),
      placeholderData: keepPreviousData,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: companyExpenseKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getCompanyExpenseById(id, { signal })),
    }),
};
