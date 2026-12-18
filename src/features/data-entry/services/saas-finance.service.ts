import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { SaasBillingCycle } from "../schemas/saas-finance.schema";

export interface SaasContract {
  id: number;
  signedAt: string;
  contractValue: number;
  status: "CONFIRMED" | "CANCELED";
  subscriptionId: number;
  productName: string | null;
  partnerName: string | null;
  currency: string;
}

export interface SaasReceipt {
  id: number;
  receivedDate: string;
  amount: number;
  isVoided: boolean;
}

export interface SaasPaymentSchedule {
  id: number;
  title: string;
  dueDate: string;
  remainingAmount: number;
  amount: number;
  paidAmount: number;
  isOverdue: boolean;
  receipts: SaasReceipt[];
}

export const getSaasFinancialContracts = (options?: RequestOptions) =>
  callApi<SaasContract[]>(
    ApiRouters.DATA_ENTRY.SAAS_CONTRACTS,
    { status: "CONFIRMED" },
    "get",
    options,
  );

export const getSaasContracts = (subscriptionId: string, options?: RequestOptions) =>
  callApi<SaasContract[]>(
    ApiRouters.DATA_ENTRY.SAAS_CONTRACTS,
    { subscriptionId, status: "CONFIRMED" },
    "get",
    options,
  );

export const getSaasContractSchedules = (contractId: string, options?: RequestOptions) =>
  callApi<SaasPaymentSchedule[]>(
    ApiRouters.DATA_ENTRY.SAAS_CONTRACT_SCHEDULES(contractId),
    undefined,
    "get",
    options,
  );

export const createSaasContract = (payload: {
  subscriptionId: number;
  contractValue: number;
  signedAt: string;
  billingCycle: SaasBillingCycle;
  currency: "VND";
}) => callApi<SaasContract>(ApiRouters.DATA_ENTRY.SAAS_CONTRACTS, payload, "post");

export const createSaasReceipt = (
  scheduleId: string,
  payload: { receivedDate: string; amount: number },
) =>
  callApi<{ id: number }>(
    ApiRouters.DATA_ENTRY.SAAS_SCHEDULE_RECEIPTS(scheduleId),
    payload,
    "post",
  );

export const deleteSaasPaymentSchedule = (id: number) =>
  callApi<null>(ApiRouters.DATA_ENTRY.SAAS_SCHEDULE(id), undefined, "delete");

export const createSaasPaymentSchedule = (
  contractId: string,
  payload: {
    title: string;
    dueDate: string;
    amount: number;
    serviceFrom: string | null;
    serviceTo: string | null;
    notes: string | null;
  },
) =>
  callApi<SaasPaymentSchedule>(
    ApiRouters.DATA_ENTRY.SAAS_CONTRACT_SCHEDULES(contractId),
    payload,
    "post",
  );
