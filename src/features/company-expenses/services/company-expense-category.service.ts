import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  CompanyExpenseCategory,
  CompanyExpenseCategoryListParams,
  CompanyExpenseCategoryUpsertPayload,
} from "../types/company-expense.type";

export const getCompanyExpenseCategories = (
  params?: CompanyExpenseCategoryListParams,
  options?: RequestOptions,
) =>
  callApi<CompanyExpenseCategory[]>(
    ApiRouters.COMPANY_EXPENSE_CATEGORIES.ROOT,
    params,
    "get",
    options,
  );

export const getCompanyExpenseCategoryById = (id: string | number, options?: RequestOptions) =>
  callApi<CompanyExpenseCategory>(
    ApiRouters.COMPANY_EXPENSE_CATEGORIES.DETAIL(id),
    undefined,
    "get",
    options,
  );

export const createCompanyExpenseCategory = (payload: CompanyExpenseCategoryUpsertPayload) =>
  callApi<CompanyExpenseCategory>(ApiRouters.COMPANY_EXPENSE_CATEGORIES.ROOT, payload, "post");

export const updateCompanyExpenseCategory = (
  id: string | number,
  payload: CompanyExpenseCategoryUpsertPayload,
) => callApi<null>(ApiRouters.COMPANY_EXPENSE_CATEGORIES.DETAIL(id), payload, "put");

export const deleteCompanyExpenseCategory = (id: string | number) =>
  callApi<null>(ApiRouters.COMPANY_EXPENSE_CATEGORIES.DETAIL(id), undefined, "delete");
