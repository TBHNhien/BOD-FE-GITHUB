import { formatUserDisplayName, type UserSalutation } from "@/shared/types/user-salutation";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { ApiResponse, PaginatedData } from "@/shared/types/api.type";
import type {
  CrmCloseLostPayload,
  CrmCloseWonPayload,
  CrmCloseWonResult,
  CrmConvertLeadToCustomerPayload,
  CrmConvertLeadToCustomerResult,
  CrmCreateCustomerPayload,
  CrmCrossSellPayload,
  CrmCustomer360Data,
  CrmCustomerCreatedResult,
  CrmCustomerPortfolioData,
  CrmCustomerPortfolioParams,
  CrmFunnelData,
  CrmFunnelParams,
  CrmLeadConvertPayload,
  CrmLeadConvertResult,
  CrmLeadCreatedResult,
  CrmLeadCreatePayload,
  CrmLeadDatesPayload,
  CrmLeadDetail,
  CrmLeadListItem,
  CrmLeadListParams,
  CrmLeadUpdatePayload,
  CrmLookupOption,
  CrmOpportunityCreatePayload,
  CrmOpportunityDatesPayload,
  CrmOpportunityDetail,
  CrmOpportunityListItem,
  CrmOpportunityListParams,
  CrmOpportunityPipelineData,
  CrmOpportunityStagePayload,
  CrmOpportunityUpdatePayload,
  CrmPipelineParams,
  CrmStatusBreakdownData,
  CrmUpdateCustomerPayload,
} from "../types/crm.type";

const toQueryString = (params: object): string => {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    sp.set(key, String(value));
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
};

export const crmService = {
  getFunnel: (
    params: CrmFunnelParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmFunnelData>> =>
    callApi<CrmFunnelData>(
      `${ApiRouters.CRM.FUNNEL}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getStatusBreakdown: (
    params: CrmFunnelParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmStatusBreakdownData>> =>
    callApi<CrmStatusBreakdownData>(
      `${ApiRouters.CRM.STATUS_BREAKDOWN}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getLeads: (
    params: CrmLeadListParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<PaginatedData<CrmLeadListItem>>> =>
    callApi<PaginatedData<CrmLeadListItem>>(
      `${ApiRouters.CRM.LEADS}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getPriorityTopLeads: (
    limit: number,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<PaginatedData<CrmLeadListItem>>> =>
    callApi<PaginatedData<CrmLeadListItem>>(
      `${ApiRouters.CRM.LEADS_PRIORITY_TOP}${toQueryString({ limit })}`,
      undefined,
      "get",
      options,
    ),

  getLeadDetail: (
    id: string | number,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmLeadDetail>> =>
    callApi<CrmLeadDetail>(ApiRouters.CRM.LEAD_DETAIL(id), undefined, "get", options),

  createLead: (payload: CrmLeadCreatePayload): Promise<ApiResponse<CrmLeadCreatedResult | null>> =>
    callApi<CrmLeadCreatedResult | null>(ApiRouters.CRM.LEADS, payload, "post"),

  updateLead: (
    id: string | number,
    payload: CrmLeadUpdatePayload,
  ): Promise<ApiResponse<CrmLeadDetail | null>> =>
    callApi<CrmLeadDetail | null>(ApiRouters.CRM.LEAD_DETAIL(id), payload, "put"),

  updateLeadDates: (
    id: string | number,
    payload: CrmLeadDatesPayload,
  ): Promise<ApiResponse<CrmLeadDetail | null>> =>
    callApi<CrmLeadDetail | null>(ApiRouters.CRM.LEAD_DATES(id), payload, "patch"),

  updateOpportunityDates: (
    id: string | number,
    payload: CrmOpportunityDatesPayload,
  ): Promise<ApiResponse<CrmOpportunityDetail | null>> =>
    callApi<CrmOpportunityDetail | null>(ApiRouters.CRM.OPPORTUNITY_DATES(id), payload, "patch"),

  deleteLead: (id: string | number): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.CRM.LEAD_DETAIL(id), undefined, "delete"),

  convertLead: (
    id: string | number,
    payload: CrmLeadConvertPayload,
  ): Promise<ApiResponse<CrmLeadConvertResult>> =>
    callApi<CrmLeadConvertResult>(ApiRouters.CRM.LEAD_CONVERT(id), payload, "post"),

  convertLeadToCustomer: (
    id: string | number,
    payload: CrmConvertLeadToCustomerPayload,
  ): Promise<ApiResponse<CrmConvertLeadToCustomerResult>> =>
    callApi<CrmConvertLeadToCustomerResult>(
      ApiRouters.CRM.LEAD_CONVERT_TO_CUSTOMER(id),
      payload,
      "post",
    ),

  getPipeline: (
    params: CrmPipelineParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmOpportunityPipelineData>> =>
    callApi<CrmOpportunityPipelineData>(
      `${ApiRouters.CRM.OPPORTUNITY_PIPELINE}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getOpportunities: (
    params: CrmOpportunityListParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<PaginatedData<CrmOpportunityListItem>>> =>
    callApi<PaginatedData<CrmOpportunityListItem>>(
      `${ApiRouters.CRM.OPPORTUNITIES}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getOpportunityDetail: (
    id: string | number,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmOpportunityDetail>> =>
    callApi<CrmOpportunityDetail>(ApiRouters.CRM.OPPORTUNITY_DETAIL(id), undefined, "get", options),

  createOpportunity: (
    payload: CrmOpportunityCreatePayload,
  ): Promise<ApiResponse<CrmOpportunityDetail | null>> =>
    callApi<CrmOpportunityDetail | null>(ApiRouters.CRM.OPPORTUNITIES, payload, "post"),

  updateOpportunity: (
    id: string | number,
    payload: CrmOpportunityUpdatePayload,
  ): Promise<ApiResponse<CrmOpportunityDetail | null>> =>
    callApi<CrmOpportunityDetail | null>(ApiRouters.CRM.OPPORTUNITY_DETAIL(id), payload, "put"),

  deleteOpportunity: (id: string | number): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.CRM.OPPORTUNITY_DETAIL(id), undefined, "delete"),

  updateOpportunityStage: (
    id: string | number,
    payload: CrmOpportunityStagePayload,
  ): Promise<ApiResponse<CrmOpportunityDetail | null>> =>
    callApi<CrmOpportunityDetail | null>(ApiRouters.CRM.OPPORTUNITY_STAGE(id), payload, "patch"),

  closeWonOpportunity: (
    id: string | number,
    payload: CrmCloseWonPayload,
  ): Promise<ApiResponse<CrmCloseWonResult>> =>
    callApi<CrmCloseWonResult>(ApiRouters.CRM.OPPORTUNITY_CLOSE_WON(id), payload, "post"),

  closeLostOpportunity: (
    id: string | number,
    payload: CrmCloseLostPayload,
  ): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.CRM.OPPORTUNITY_CLOSE_LOST(id), payload, "post"),

  getCustomerPortfolio: (
    params: CrmCustomerPortfolioParams,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmCustomerPortfolioData>> =>
    callApi<CrmCustomerPortfolioData>(
      `${ApiRouters.CRM.CUSTOMER_PORTFOLIO}${toQueryString(params)}`,
      undefined,
      "get",
      options,
    ),

  getCustomer360: (
    id: string | number,
    options?: { signal?: AbortSignal },
  ): Promise<ApiResponse<CrmCustomer360Data>> =>
    callApi<CrmCustomer360Data>(ApiRouters.CRM.CUSTOMER_360(id), undefined, "get", options),

  createCustomer: (
    payload: CrmCreateCustomerPayload,
  ): Promise<ApiResponse<CrmCustomerCreatedResult>> =>
    callApi<CrmCustomerCreatedResult>(ApiRouters.CRM.CUSTOMERS, payload, "post"),

  updateCustomer: (
    id: string | number,
    payload: CrmUpdateCustomerPayload,
  ): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.CRM.CUSTOMER_DETAIL(id), payload, "put"),

  uploadCustomerLogo: (
    id: string | number,
    file: File,
  ): Promise<ApiResponse<{ logoFileId: number }>> => {
    const formData = new FormData();
    formData.append("file", file, file.name);
    return callApi<{ logoFileId: number }>(ApiRouters.CRM.CUSTOMER_LOGO(id), formData, "post");
  },

  deleteCustomerLogo: (id: string | number): Promise<ApiResponse<null>> =>
    callApi<null>(ApiRouters.CRM.CUSTOMER_LOGO(id), undefined, "delete"),

  createCrossSell: (
    customerId: string | number,
    payload: CrmCrossSellPayload,
  ): Promise<ApiResponse<{ id?: number; opportunityId?: number } | null>> =>
    callApi<{ id?: number; opportunityId?: number } | null>(
      ApiRouters.CRM.CUSTOMER_CROSS_SELL(customerId),
      payload,
      "post",
    ),

  getIndustryOptions: async (options?: { signal?: AbortSignal }): Promise<CrmLookupOption[]> => {
    const res = await callApi<{ id: number; name: string }[]>(
      ApiRouters.INDUSTRIES.ROOT,
      undefined,
      "get",
      options,
    );
    if (!res.result || !Array.isArray(res.data)) return [];
    return res.data.map((item) => ({ id: item.id, label: item.name }));
  },

  getOwnerOptions: async (options?: { signal?: AbortSignal }): Promise<CrmLookupOption[]> => {
    const res = await callApi<{
      items?: {
        id: number;
        fullName: string;
        email?: string;
        salutation?: UserSalutation | null;
      }[];
    }>(ApiRouters.USERS.OPTIONS, undefined, "get", options);
    if (!res.result || !Array.isArray(res.data?.items)) return [];
    return res.data.items.map((item) => ({
      id: item.id,
      label: formatUserDisplayName(item),
      sublabel: item.email,
    }));
  },

  getPartnerOptions: async (options?: {
    signal?: AbortSignal;
    isCustomer?: boolean;
    status?: string;
  }): Promise<CrmLookupOption[]> => {
    const qs = toQueryString({
      isCustomer: options?.isCustomer,
      status: options?.status,
    });
    const res = await callApi<{ id: number; name: string }[]>(
      `${ApiRouters.PARTNERS.ALL}${qs}`,
      undefined,
      "get",
      { signal: options?.signal },
    );
    if (!res.result || !Array.isArray(res.data)) return [];
    return res.data.map((item) => ({ id: item.id, label: item.name }));
  },

  getProjectOptions: async (options?: {
    signal?: AbortSignal;
    hasOpportunity?: boolean;
    customerPartnerId?: number | null;
  }): Promise<CrmLookupOption[]> => {
    const qs = toQueryString({
      page: 1,
      pageSize: 100,
      hasOpportunity: options?.hasOpportunity,
      customerPartnerId: options?.customerPartnerId ?? undefined,
    });
    const res = await callApi<PaginatedData<{ id: number; name: string }>>(
      `${ApiRouters.PROJECTS.ROOT}${qs}`,
      undefined,
      "get",
      { signal: options?.signal },
    );
    if (!res.result || !Array.isArray(res.data?.items)) return [];
    return res.data.items.map((item) => ({ id: item.id, label: item.name }));
  },
};
