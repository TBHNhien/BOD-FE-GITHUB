import { keepPreviousData, queryOptions, useQuery, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { crmService } from "../services/crm.service";
import type {
  CrmCustomerPortfolioParams,
  CrmFunnelParams,
  CrmLeadListParams,
  CrmOpportunityListParams,
  CrmPipelineParams,
} from "../types/crm.type";

export const crmKeys = {
  all: ["crm"] as const,
  funnel: (params: CrmFunnelParams) => [...crmKeys.all, "funnel", params] as const,
  funnelRoot: () => [...crmKeys.all, "funnel"] as const,
  statusBreakdown: (params: CrmFunnelParams) =>
    [...crmKeys.all, "status-breakdown", params] as const,
  statusBreakdownRoot: () => [...crmKeys.all, "status-breakdown"] as const,
  leadsRoot: () => [...crmKeys.all, "leads"] as const,
  leads: (params: CrmLeadListParams) => [...crmKeys.leadsRoot(), params] as const,
  priorityTopLeads: (limit: number) => [...crmKeys.leadsRoot(), "priority-top", limit] as const,
  leadDetail: (id: string | number) => [...crmKeys.leadsRoot(), "detail", String(id)] as const,
  opportunitiesRoot: () => [...crmKeys.all, "opportunities"] as const,
  pipeline: (params: CrmPipelineParams) =>
    [...crmKeys.opportunitiesRoot(), "pipeline", params] as const,
  opportunities: (params: CrmOpportunityListParams) =>
    [...crmKeys.opportunitiesRoot(), "list", params] as const,
  opportunityDetail: (id: string | number) =>
    [...crmKeys.opportunitiesRoot(), "detail", String(id)] as const,
  customersRoot: () => [...crmKeys.all, "customers"] as const,
  customerPortfolio: (params: CrmCustomerPortfolioParams) =>
    [...crmKeys.customersRoot(), "portfolio", params] as const,
  customer360: (id: string | number) => [...crmKeys.customersRoot(), "360", String(id)] as const,
  lookups: (kind: "industries" | "owners" | "partners" | "activeCustomers" | "projects") =>
    [...crmKeys.all, "lookups", kind] as const,
};

export const crmQueries = {
  funnel: (params: CrmFunnelParams) =>
    queryOptions({
      queryKey: crmKeys.funnel(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getFunnel(params, { signal })),
      staleTime: 60_000,
      placeholderData: keepPreviousData,
    }),

  statusBreakdown: (params: CrmFunnelParams) =>
    queryOptions({
      queryKey: crmKeys.statusBreakdown(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getStatusBreakdown(params, { signal })),
      staleTime: 60_000,
      placeholderData: keepPreviousData,
    }),

  leads: (params: CrmLeadListParams) =>
    queryOptions({
      queryKey: crmKeys.leads(params),
      queryFn: async ({ signal }) => unwrapApiResult(await crmService.getLeads(params, { signal })),
      staleTime: 30_000,
    }),

  priorityTopLeads: (limit: number) =>
    queryOptions({
      queryKey: crmKeys.priorityTopLeads(limit),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getPriorityTopLeads(limit, { signal })),
      staleTime: 30_000,
    }),

  leadDetail: (id: string | number) =>
    queryOptions({
      queryKey: crmKeys.leadDetail(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getLeadDetail(id, { signal })),
      staleTime: 30_000,
    }),

  pipeline: (params: CrmPipelineParams) =>
    queryOptions({
      queryKey: crmKeys.pipeline(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getPipeline(params, { signal })),
      staleTime: 30_000,
    }),

  opportunities: (params: CrmOpportunityListParams) =>
    queryOptions({
      queryKey: crmKeys.opportunities(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getOpportunities(params, { signal })),
      staleTime: 30_000,
    }),

  opportunityDetail: (id: string | number) =>
    queryOptions({
      queryKey: crmKeys.opportunityDetail(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getOpportunityDetail(id, { signal })),
      staleTime: 30_000,
    }),

  customerPortfolio: (params: CrmCustomerPortfolioParams) =>
    queryOptions({
      queryKey: crmKeys.customerPortfolio(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getCustomerPortfolio(params, { signal })),
      staleTime: 30_000,
    }),

  customer360: (id: string | number) =>
    queryOptions({
      queryKey: crmKeys.customer360(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await crmService.getCustomer360(id, { signal })),
      staleTime: 30_000,
    }),
};

/**
 * Tải danh mục dropdown phụ trợ cho CRM, luôn gate theo quyền của module sở hữu
 * để không bắn request 403 khi tài khoản thiếu quyền đọc module khác.
 */
export const useCrmLookups = (opts?: {
  industries?: boolean;
  owners?: boolean;
  partners?: boolean;
  /** Chỉ tải khách hàng chính thức (`GET /api/partners/all?isCustomer=true&status=ACTIVE`). */
  activeCustomers?: boolean;
  projects?: boolean;
  /** Chỉ tải dự án chưa gắn Opportunity (`hasOpportunity=false`), dùng cho modal Chốt Thắng. */
  unlinkedProjects?: boolean;
}) => {
  const { can } = usePermissions();

  const industriesQuery = useQuery({
    queryKey: crmKeys.lookups("industries"),
    queryFn: ({ signal }) => crmService.getIndustryOptions({ signal }),
    enabled: Boolean(opts?.industries) && can("Industry.ReadAll"),
    staleTime: 5 * 60_000,
  });

  const ownersQuery = useQuery({
    queryKey: crmKeys.lookups("owners"),
    queryFn: ({ signal }) => crmService.getOwnerOptions({ signal }),
    enabled: Boolean(opts?.owners) && can("User.ReadAll"),
    staleTime: 5 * 60_000,
  });

  const partnersQuery = useQuery({
    queryKey: crmKeys.lookups("partners"),
    queryFn: ({ signal }) => crmService.getPartnerOptions({ signal }),
    enabled: Boolean(opts?.partners) && can("Partner.ReadAll"),
    staleTime: 5 * 60_000,
  });

  const activeCustomersQuery = useQuery({
    queryKey: crmKeys.lookups("activeCustomers"),
    queryFn: ({ signal }) =>
      crmService.getPartnerOptions({ signal, isCustomer: true, status: "ACTIVE" }),
    enabled: Boolean(opts?.activeCustomers) && can("Partner.ReadAll"),
    staleTime: 60_000,
  });

  const projectsQuery = useQuery({
    queryKey: opts?.unlinkedProjects
      ? [...crmKeys.lookups("projects"), "unlinked"]
      : crmKeys.lookups("projects"),
    queryFn: ({ signal }) =>
      crmService.getProjectOptions({
        signal,
        hasOpportunity: opts?.unlinkedProjects ? false : undefined,
      }),
    enabled: Boolean(opts?.projects || opts?.unlinkedProjects) && can("Project.ReadAll"),
    staleTime: opts?.unlinkedProjects ? 30_000 : 5 * 60_000,
  });

  return {
    industries: industriesQuery.data ?? [],
    owners: ownersQuery.data ?? [],
    partners: partnersQuery.data ?? [],
    activeCustomers: activeCustomersQuery.data ?? [],
    projects: projectsQuery.data ?? [],
  };
};

/** Sửa ngày Lead/Opportunity làm đổi phễu + biểu đồ T1..T12 và lịch sử giai đoạn → tải lại mọi nhóm liên quan. */
export const refreshCrmAfterDateChange = (queryClient: QueryClient) =>
  Promise.all(
    [
      crmKeys.leadsRoot(),
      crmKeys.opportunitiesRoot(),
      crmKeys.customersRoot(),
      crmKeys.funnelRoot(),
      crmKeys.statusBreakdownRoot(),
    ].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );
