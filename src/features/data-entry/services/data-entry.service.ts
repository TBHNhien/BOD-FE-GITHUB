import type { ProductListResult } from "@/features/products";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  AccountingMonthRecord,
  AccountingMonthUpsertPayload,
  DataEntryStatusResponse,
  FinanceMonthRecord,
  FinanceMonthUpsertPayload,
  HrMonthRecord,
  HrMonthUpsertPayload,
  RevenueCostTotalsPayload,
  RevenueCostYear,
  SaasSubscriptionListResult,
  SaasSubscriptionPageParams,
  SaasSubscriptionPageResult,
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

/* ── 3. Nhân sự ── */

export const getHrMonth = (month: string, options?: RequestOptions) =>
  callApi<HrMonthRecord>(ApiRouters.DATA_ENTRY.HR_MONTH(month), undefined, "get", options);

export const saveHrMonth = (month: string, payload: HrMonthUpsertPayload) =>
  callApi<HrMonthRecord>(ApiRouters.DATA_ENTRY.HR_MONTH(month), payload, "put");

/* ── 4. SaaS ── */

export const getSaasSubscriptions = (
  params: { status?: string; partnerId?: number; productId?: number; saasCategoryId?: number },
  options?: RequestOptions,
) =>
  callApi<SaasSubscriptionListResult>(ApiRouters.DATA_ENTRY.SUBSCRIPTIONS, params, "get", options);

export const getSaasSubscriptionPage = (
  params: SaasSubscriptionPageParams,
  options?: RequestOptions,
) =>
  callApi<SaasSubscriptionPageResult>(
    ApiRouters.DATA_ENTRY.SUBSCRIPTIONS_PAGED,
    { ...params },
    "get",
    options,
  );

export const createSaasSubscription = (payload: SaasSubscriptionUpsertPayload) =>
  callApi<SaasSubscriptionRecord>(ApiRouters.DATA_ENTRY.SUBSCRIPTIONS, payload, "post");

export const updateSaasSubscription = (id: number, payload: SaasSubscriptionUpsertPayload) =>
  callApi<SaasSubscriptionRecord>(ApiRouters.DATA_ENTRY.SUBSCRIPTION_DETAIL(id), payload, "put");

export const deleteSaasSubscription = (id: number) =>
  callApi<null>(ApiRouters.DATA_ENTRY.SUBSCRIPTION_DETAIL(id), undefined, "delete");

/** Danh mục sản phẩm thật — chỉ gọi khi tài khoản có `Product.ReadAll`. */
export const getRealProductOptions = (options?: RequestOptions) =>
  callApi<ProductListResult>(ApiRouters.PRODUCTS.ROOT, { page: 1, pageSize: 100 }, "get", options);
