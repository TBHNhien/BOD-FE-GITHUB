import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getCompanyExpenseCategories,
  getCompanyExpenseCategoryById,
} from "../services/company-expense-category.service";
import type { CompanyExpenseCategoryListParams } from "../types/company-expense.type";

export const companyExpenseCategoryKeys = {
  all: ["company-expense-categories"] as const,
  lists: () => [...companyExpenseCategoryKeys.all, "list"] as const,
  list: (params: CompanyExpenseCategoryListParams = {}) =>
    [...companyExpenseCategoryKeys.lists(), params] as const,
  detail: (id: string) => [...companyExpenseCategoryKeys.all, "detail", id] as const,
};

export const refreshCompanyExpenseCategories = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({ queryKey: companyExpenseCategoryKeys.all });

export const companyExpenseCategoryQueries = {
  list: (params: CompanyExpenseCategoryListParams = {}) =>
    queryOptions({
      queryKey: companyExpenseCategoryKeys.list(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyExpenseCategories(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: companyExpenseCategoryKeys.detail(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyExpenseCategoryById(id, { signal })),
    }),
};
