import type { ProductListResult } from "@/features/products";
import type { ProjectListItem } from "@/features/projects";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { ApiResponse, PaginatedData, RequestOptions } from "@/shared/types/api.type";
import type {
  AccountingMonthRecord,
  AccountingMonthUpsertPayload,
  DataEntryStatusResponse,
  FinanceMonthRecord,
  FinanceMonthUpsertPayload,
  HrMonthRecord,
  HrMonthUpsertPayload,
  PaymentMilestoneListResult,
  PaymentMilestoneRecord,
  RevenueCostTotalsPayload,
  RevenueCostYear,
  PaymentMilestoneUpsertPayload,
  PlannedExpenseListResult,
  PlannedExpenseRecord,
  PlannedExpenseUpsertPayload,
  SaasCostsMonthRecord,
  SaasCostsMonthUpsertPayload,
  SaasSubscriptionListResult,
  SaasSubscriptionRecord,
  SaasSubscriptionUpsertPayload,
} from "../types/data-entry.type";

export const getDataEntryStatus = (
  params: { month: string; year: number },
  options?: RequestOptions,
) => callApi<DataEntryStatusResponse>(ApiRouters.DATA_ENTRY.STATUS, params, "get", options);

/* ── 1. Tài chính ── */

export const getRevenueCostTotals = (year: number, options?: RequestOptions) =>
  callApi<RevenueCostYear>(ApiRouters.DATA_ENTRY.REVENUE_COST_TOTALS, { year }, "get", options);

export const saveRevenueCostTotals = (payload: RevenueCostTotalsPayload) =>
  callApi<RevenueCostYear>(ApiRouters.DATA_ENTRY.REVENUE_COST_TOTALS, payload, "put");

/** Tổng Chi phí doanh nghiệp của 1 tháng — để so lệch ở tab Tài chính (quyền CompanyExpense.ReadAll). */
export const getCompanyExpenseMonthTotal = async (
  month: string,
  options?: RequestOptions,
): Promise<ApiResponse<number | null>> => {
  const [year, m] = month.split("-").map(Number);
  const res = await callApi<{ totals: { totalAmount: number | string | null } }>(
    ApiRouters.COMPANY_EXPENSES.SUMMARY,
    { year, month: m },
    "get",
    options,
  );
  const amount = res.result ? res.data?.totals.totalAmount : null;
  return { ...res, data: amount === null || amount === undefined ? null : Number(amount) };
};

export const getFinanceMonth = (month: string, options?: RequestOptions) =>
  callApi<FinanceMonthRecord>(
    ApiRouters.DATA_ENTRY.FINANCE_MONTH(month),
    undefined,
    "get",
    options,
  );

export const saveFinanceMonth = (month: string, payload: FinanceMonthUpsertPayload) =>
  callApi<FinanceMonthRecord>(ApiRouters.DATA_ENTRY.FINANCE_MONTH(month), payload, "put");

/* ── 2. Kế toán ── */

export const getAccountingMonth = (month: string, options?: RequestOptions) =>
  callApi<AccountingMonthRecord>(
    ApiRouters.DATA_ENTRY.ACCOUNTING_MONTH(month),
    undefined,
    "get",
    options,
  );

export const saveAccountingMonth = (month: string, payload: AccountingMonthUpsertPayload) =>
  callApi<AccountingMonthRecord>(ApiRouters.DATA_ENTRY.ACCOUNTING_MONTH(month), payload, "put");

/* ── 3. Dự chi ── */

export const getPlannedExpenses = (
  params: { month?: string; status?: string },
  options?: RequestOptions,
) =>
  callApi<PlannedExpenseListResult>(ApiRouters.DATA_ENTRY.PLANNED_EXPENSES, params, "get", options);

export const createPlannedExpense = (payload: PlannedExpenseUpsertPayload) =>
  callApi<PlannedExpenseRecord>(ApiRouters.DATA_ENTRY.PLANNED_EXPENSES, payload, "post");

export const updatePlannedExpense = (id: number, payload: PlannedExpenseUpsertPayload) =>
  callApi<PlannedExpenseRecord>(ApiRouters.DATA_ENTRY.PLANNED_EXPENSE_DETAIL(id), payload, "put");

export const deletePlannedExpense = (id: number) =>
  callApi<null>(ApiRouters.DATA_ENTRY.PLANNED_EXPENSE_DETAIL(id), undefined, "delete");

/* ── 4. Thu tiền ── */

export const getPaymentMilestones = (
  params: { month?: string; status?: string },
  options?: RequestOptions,
) =>
  callApi<PaymentMilestoneListResult>(
    ApiRouters.DATA_ENTRY.PAYMENT_MILESTONES,
    params,
    "get",
    options,
  );

export const createPaymentMilestone = (payload: PaymentMilestoneUpsertPayload) =>
  callApi<PaymentMilestoneRecord>(ApiRouters.DATA_ENTRY.PAYMENT_MILESTONES, payload, "post");

export const updatePaymentMilestone = (id: number, payload: PaymentMilestoneUpsertPayload) =>
  callApi<PaymentMilestoneRecord>(
    ApiRouters.DATA_ENTRY.PAYMENT_MILESTONE_DETAIL(id),
    payload,
    "put",
  );

export const deletePaymentMilestone = (id: number) =>
  callApi<null>(ApiRouters.DATA_ENTRY.PAYMENT_MILESTONE_DETAIL(id), undefined, "delete");

/** Danh mục dự án thật — chỉ gọi khi tài khoản có `Project.ReadAll`. */
export const getRealProjectOptions = (options?: RequestOptions) =>
  callApi<PaginatedData<ProjectListItem>>(
    ApiRouters.PROJECTS.ROOT,
    { page: 1, pageSize: 100 },
    "get",
    options,
  );

/* ── 5. Nhân sự ── */

export const getHrMonth = (month: string, options?: RequestOptions) =>
  callApi<HrMonthRecord>(ApiRouters.DATA_ENTRY.HR_MONTH(month), undefined, "get", options);

export const saveHrMonth = (month: string, payload: HrMonthUpsertPayload) =>
  callApi<HrMonthRecord>(ApiRouters.DATA_ENTRY.HR_MONTH(month), payload, "put");

/* ── 6. SaaS ── */

export const getSaasSubscriptions = (params: { status?: string }, options?: RequestOptions) =>
  callApi<SaasSubscriptionListResult>(ApiRouters.DATA_ENTRY.SUBSCRIPTIONS, params, "get", options);

export const createSaasSubscription = (payload: SaasSubscriptionUpsertPayload) =>
  callApi<SaasSubscriptionRecord>(ApiRouters.DATA_ENTRY.SUBSCRIPTIONS, payload, "post");

export const updateSaasSubscription = (id: number, payload: SaasSubscriptionUpsertPayload) =>
  callApi<SaasSubscriptionRecord>(ApiRouters.DATA_ENTRY.SUBSCRIPTION_DETAIL(id), payload, "put");

export const deleteSaasSubscription = (id: number) =>
  callApi<null>(ApiRouters.DATA_ENTRY.SUBSCRIPTION_DETAIL(id), undefined, "delete");

export const getSaasCostsMonth = (month: string, options?: RequestOptions) =>
  callApi<SaasCostsMonthRecord>(
    ApiRouters.DATA_ENTRY.SAAS_COSTS_MONTH(month),
    undefined,
    "get",
    options,
  );

export const saveSaasCostsMonth = (month: string, payload: SaasCostsMonthUpsertPayload) =>
  callApi<SaasCostsMonthRecord>(ApiRouters.DATA_ENTRY.SAAS_COSTS_MONTH(month), payload, "put");

/** Danh mục sản phẩm thật — chỉ gọi khi tài khoản có `Product.ReadAll`. */
export const getRealProductOptions = (options?: RequestOptions) =>
  callApi<ProductListResult>(ApiRouters.PRODUCTS.ROOT, { page: 1, pageSize: 100 }, "get", options);
