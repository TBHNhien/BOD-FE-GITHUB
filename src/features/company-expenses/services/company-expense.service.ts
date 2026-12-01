import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  CompanyExpenseFilter,
  CompanyExpenseListParams,
  CompanyExpenseListResult,
  CompanyExpenseRecord,
  CompanyExpenseSummary,
  CompanyExpenseUpsertPayload,
} from "../types/company-expense.type";

export const getCompanyExpenseList = (params: CompanyExpenseListParams, options?: RequestOptions) =>
  callApi<CompanyExpenseListResult>(ApiRouters.COMPANY_EXPENSES.ROOT, params, "get", options);

export const getCompanyExpenseSummary = (params: CompanyExpenseFilter, options?: RequestOptions) =>
  callApi<CompanyExpenseSummary>(ApiRouters.COMPANY_EXPENSES.SUMMARY, params, "get", options);

export const getCompanyExpenseById = (id: string | number, options?: RequestOptions) =>
  callApi<CompanyExpenseRecord>(ApiRouters.COMPANY_EXPENSES.DETAIL(id), undefined, "get", options);

export const createCompanyExpense = (payload: CompanyExpenseUpsertPayload) =>
  callApi<null>(ApiRouters.COMPANY_EXPENSES.ROOT, payload, "post");

export const updateCompanyExpense = (id: string | number, payload: CompanyExpenseUpsertPayload) =>
  callApi<null>(ApiRouters.COMPANY_EXPENSES.DETAIL(id), payload, "put");

export const deleteCompanyExpense = (id: string | number) =>
  callApi<null>(ApiRouters.COMPANY_EXPENSES.DETAIL(id), undefined, "delete");
