import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { dashboardKeys } from "@/features/dashboard";
import { saasCategoryKeys } from "@/features/saas-categories";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getAccountingMonth,
  getDataEntryStatus,
  getFinanceMonth,
  getHrMonth,
  getRealProductOptions,
  getRevenueCostTotals,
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

export const refreshHrMonth = (queryClient: QueryClient, month: string) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: dataEntryKeys.hr(month) }),
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "hr"] }),
    refreshDataEntryStatus(queryClient),
  ]);

export const refreshSaasSubscriptions = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: [...dataEntryKeys.all, "subscriptions"] }),
    queryClient.invalidateQueries({ queryKey: saasCategoryKeys.all }),
    queryClient.invalidateQueries({ queryKey: ["crm", "customers"] }),
    queryClient.invalidateQueries({ queryKey: ["saas"] }),
    // Hoa hồng của thuê bao đi vào chi phí doanh nghiệp và màn Quản Trị.
    queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
    queryClient.invalidateQueries({ queryKey: ["company-expenses"] }),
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
  productOptions: () =>
    queryOptions({
      queryKey: dataEntryKeys.productOptions(),
      queryFn: async ({ signal }) => unwrapApiResult(await getRealProductOptions({ signal })),
      staleTime: 5 * 60 * 1000,
      retry: false,
    }),
};
