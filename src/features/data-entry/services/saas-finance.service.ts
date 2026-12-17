import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { SaasBillingCycle } from "../schemas/saas-finance.schema";

interface SaasContract {
  id: number;
  signedAt: string;
  contractValue: number;
  status: "CONFIRMED" | "CANCELED";
}

interface SaasPaymentSchedule {
  id: number;
  title: string;
  dueDate: string;
  remainingAmount: number;
}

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
