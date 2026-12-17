import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { dashboardKeys } from "@/features/dashboard";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getAccountingMonth,
  getDataEntryStatus,
  getFinanceMonth,
  getHrMonth,
  getPaymentMilestones,
  getPlannedExpenses,
  getRealProductOptions,
  getRealProjectOptions,
  getRevenueCostTotals,
  getSaasCostsMonth,
  getSaasSubscriptionPage,
  getSaasSubscriptions,
} from "../services/data-entry.service";

import type { SaasSubscriptionPageParams } from "../types/data-entry.type";

export const dataEntryKeys = {
  all: ["data-entry"] as const,
  status: (month: string, year: number) => [...dataEntryKeys.all, "status", month, year] as const,
  finance: (month: string) => [...dataEntryKeys.all, "finance", month] as const,
  revenueCostTotals: (year: number) => [...dataEntryKeys.all, "revenue-cost-totals", year] as const,
  accounting: (month: string) => [...dataEntryKeys.all, "accounting", month] as const,
  plannedExpenses: (month?: string, status?: string) =>
    [...dataEntryKeys.all, "planned-expenses", month ?? "all", status ?? "all"] as const,
  paymentMilestones: (month?: string, status?: string) =>
    [...dataEntryKeys.all, "payment-milestones", month ?? "all", status ?? "all"] as const,
  hr: (month: string) => [...dataEntryKeys.all, "hr", month] as const,
  subscriptions: (params?: {
    status?: string;
    partnerId?: number;
    productId?: number;
    saasCategoryId?: number;
  }) =>
    [
      ...dataEntryKeys.all,
      "subscriptions",
      params?.status ?? "all",
      params?.partnerId ?? "all",
      params?.productId ?? "all",
      params?.saasCategoryId ?? "all",
    ] as const,
  saasCosts: (month: string) => [...dataEntryKeys.all, "saas-costs", month] as const,
  projectOptions: () => [...dataEntryKeys.all, "project-options"] as const,
  productOptions: () => [...dataEntryKeys.all, "product-options"] as const,
};

export const refreshDataEntryStatus = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "status"] }),
    queryClient.invalidateQueries({ queryKey: dashboardKeys.all }),
  ]);

export const refreshFinanceMonth = (queryClient: QueryClient, month: string) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: dataEntryKeys.finance(month) }),
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "finance"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshAccountingMonth = (queryClient: QueryClient, month: string) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: dataEntryKeys.accounting(month) }),
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "accounting"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshPlannedExpenses = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "planned-expenses"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshPaymentMilestones = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "payment-milestones"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshHrMonth = (queryClient: QueryClient, month: string) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: dataEntryKeys.hr(month) }),
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "hr"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshSaasSubscriptions = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "subscriptions"] }),
    queryClient.invalidateQueries({ queryKey: ["crm", "customers"] }),
    queryClient.invalidateQueries({ queryKey: ["saas"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshSaasCostsMonth = (queryClient: QueryClient, month: string) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: dataEntryKeys.saasCosts(month) }),
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "saas-costs"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const dataEntryQueries = {
  status: (month: string, year: number) =>
    queryOptions({
      queryKey: dataEntryKeys.status(month, year),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getDataEntryStatus({ month, year }, { signal })),
    }),
  revenueCostTotals: (year: number) =>
    queryOptions({
      queryKey: dataEntryKeys.revenueCostTotals(year),
      queryFn: async ({ signal }) => unwrapApiResult(await getRevenueCostTotals(year, { signal })),
    }),
  finance: (month: string) =>
    queryOptions({
      queryKey: dataEntryKeys.finance(month),
      queryFn: async ({ signal }) => unwrapApiResult(await getFinanceMonth(month, { signal })),
    }),
  accounting: (month: string) =>
    queryOptions({
      queryKey: dataEntryKeys.accounting(month),
      queryFn: async ({ signal }) => unwrapApiResult(await getAccountingMonth(month, { signal })),
    }),
  plannedExpenses: (params: { month?: string; status?: string }) =>
    queryOptions({
      queryKey: dataEntryKeys.plannedExpenses(params.month, params.status),
      queryFn: async ({ signal }) => unwrapApiResult(await getPlannedExpenses(params, { signal })),
    }),
  paymentMilestones: (params: { month?: string; status?: string }) =>
    queryOptions({
      queryKey: dataEntryKeys.paymentMilestones(params.month, params.status),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getPaymentMilestones(params, { signal })),
    }),
  hr: (month: string) =>
    queryOptions({
      queryKey: dataEntryKeys.hr(month),
      queryFn: async ({ signal }) => unwrapApiResult(await getHrMonth(month, { signal })),
    }),
  subscriptionPage: (params: SaasSubscriptionPageParams) =>
    queryOptions({
      queryKey: [...dataEntryKeys.all, "subscriptions", "paged", params] as const,
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getSaasSubscriptionPage(params, { signal })),
    }),
  subscriptions: (params: {
    status?: string;
    partnerId?: number;
    productId?: number;
    saasCategoryId?: number;
  }) =>
    queryOptions({
      queryKey: dataEntryKeys.subscriptions(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getSaasSubscriptions(params, { signal })),
    }),
  saasCosts: (month: string) =>
    queryOptions({
      queryKey: dataEntryKeys.saasCosts(month),
      queryFn: async ({ signal }) => unwrapApiResult(await getSaasCostsMonth(month, { signal })),
    }),
  projectOptions: () =>
    queryOptions({
      queryKey: dataEntryKeys.projectOptions(),
      queryFn: async ({ signal }) => unwrapApiResult(await getRealProjectOptions({ signal })),
      staleTime: 5 * 60 * 1000,
      retry: false,
    }),
  productOptions: () =>
    queryOptions({
      queryKey: dataEntryKeys.productOptions(),
      queryFn: async ({ signal }) => unwrapApiResult(await getRealProductOptions({ signal })),
      staleTime: 5 * 60 * 1000,
      retry: false,
    }),
};
