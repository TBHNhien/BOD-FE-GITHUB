import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getLatestPhaseFinance,
  getLatestProjectFinance,
  getPhaseFinances,
  getProgressReports,
  getProjectById,
  getProjectCustomerContacts,
  getProjectFinancialDetails,
  getProjectContract,
  getProjectFinances,
  getProjectLookups,
  getProjectPhase,
  getProjectPhases,
  getProjects,
  getProjectSaasSubscriptions,
  getProjectStatusCounts,
} from "../services/project.service";
import {
  getAcceptance,
  getAcceptances,
  getAddenda,
  getAddendum,
  getPhaseAllocations,
  getPhaseDossier,
  getProjectContractTerms,
  getProjectDocuments,
  getPhaseMilestones,
  getProjectOverview,
  getSow,
  getSowVersion,
  getSows,
} from "../services/project-dossier.service";
import type { ProjectLifecycleStatus } from "../constants/project.constants";
import type {
  DossierListParams,
  ProjectContractTermsParams,
  ProjectOverviewQuery,
} from "../types/project-dossier.type";
import type {
  ProjectCountQuery,
  ProjectKanbanFilters,
  ProjectListQuery,
  ProjectListItem,
  ProjectLookupsQuery,
} from "../types/project.type";

export const HISTORY_PAGE_SIZE = 10;
export const KANBAN_PAGE_SIZE = 10;

export const projectKeys = {
  all: ["projects"] as const,
  customerContacts: (id: number) => [...projectKeys.all, "customer-contacts", id] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params: ProjectListQuery) => [...projectKeys.lists(), params] as const,
  counts: (params: ProjectCountQuery) => [...projectKeys.all, "counts", params] as const,
  kanbanColumns: () => [...projectKeys.all, "kanban"] as const,
  kanbanColumn: (status: ProjectLifecycleStatus, filters: ProjectKanbanFilters) =>
    [...projectKeys.kanbanColumns(), status, filters] as const,
  lookups: (params: ProjectLookupsQuery = {}) => [...projectKeys.all, "lookups", params] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
  contract: (id: string) => [...projectKeys.detail(id), "contract"] as const,
  phases: (id: string) => [...projectKeys.detail(id), "phases"] as const,
  phase: (id: string, phaseId: string) => [...projectKeys.phases(id), phaseId] as const,
  phaseFinances: (id: string, phaseId: string) =>
    [...projectKeys.phase(id, phaseId), "finances"] as const,
  phaseFinanceLatest: (id: string, phaseId: string) =>
    [...projectKeys.phase(id, phaseId), "finance-latest"] as const,
  finances: (id: string) => [...projectKeys.detail(id), "finances"] as const,
  financeLatest: (id: string) => [...projectKeys.detail(id), "finance-latest"] as const,
  financialDetails: (id: string) => [...projectKeys.detail(id), "financial-details"] as const,
  progress: (id: string) => [...projectKeys.detail(id), "progress"] as const,
  saasSubscriptionsAll: (id: string) => [...projectKeys.detail(id), "saas-subscriptions"] as const,
  saasSubscriptions: (id: string, available: boolean) =>
    [...projectKeys.saasSubscriptionsAll(id), available ? "available" : "assigned"] as const,
  overview: (id: string, params: ProjectOverviewQuery = {}) =>
    [...projectKeys.detail(id), "overview", params] as const,
  phaseMilestones: (id: string, phaseId: number) =>
    [...projectKeys.detail(id), "phase-milestones", phaseId] as const,
  documents: (id: string) => [...projectKeys.detail(id), "documents"] as const,
  contractTerms: (id: string, params: ProjectContractTermsParams) =>
    [...projectKeys.detail(id), "contract-terms", params] as const,
  addenda: (id: string) => [...projectKeys.detail(id), "addenda"] as const,
  addendaList: (id: string, params: DossierListParams) =>
    [...projectKeys.addenda(id), "list", params] as const,
  addendum: (id: string, addendumId: string) =>
    [...projectKeys.addenda(id), "detail", addendumId] as const,
  allocations: (id: string) => [...projectKeys.detail(id), "phase-allocations"] as const,
  sows: (id: string) => [...projectKeys.detail(id), "sows"] as const,
  sowsList: (id: string, params: DossierListParams) =>
    [...projectKeys.sows(id), "list", params] as const,
  sow: (id: string, sowId: string) => [...projectKeys.sows(id), "detail", sowId] as const,
  sowVersion: (id: string, sowId: string, versionId: string) =>
    [...projectKeys.sow(id, sowId), "version", versionId] as const,
  acceptances: (id: string) => [...projectKeys.detail(id), "acceptances"] as const,
  acceptancesList: (id: string, params: DossierListParams) =>
    [...projectKeys.acceptances(id), "list", params] as const,
  acceptance: (id: string, acceptanceId: string) =>
    [...projectKeys.acceptances(id), "detail", acceptanceId] as const,
  phaseDossier: (id: string, phaseId: string) =>
    [...projectKeys.phase(id, phaseId), "dossier"] as const,
};

interface PageMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages?: number;
}

/** Trang kế tiếp khi `page < totalPages` (BE `size` đã được BFF đổi thành `pageSize`). */
const nextPageOf = (last: PageMeta): number | undefined => {
  const totalPages =
    last.totalPages ?? (last.pageSize > 0 ? Math.ceil(last.total / last.pageSize) : 0);
  return last.page < totalPages ? last.page + 1 : undefined;
};

/** Gộp các trang đã tải, bỏ dòng trùng `id` khi dữ liệu dịch trang giữa hai lần gọi. */
export const flattenPages = <T extends { id: number }>(
  pages: readonly { items: readonly T[] }[] | undefined,
): T[] => {
  const seen = new Set<number>();
  const rows: T[] = [];
  for (const page of pages ?? []) {
    for (const item of page.items) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      rows.push(item);
    }
  }
  return rows;
};

export const projectQueries = {
  customerContacts: (id: number) =>
    queryOptions({
      queryKey: projectKeys.customerContacts(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectCustomerContacts(id, { signal })),
    }),
  portfolioList: (params: Omit<ProjectListQuery, "page" | "pageSize">) =>
    queryOptions({
      queryKey: [...projectKeys.lists(), "portfolio", params],
      queryFn: async ({ signal }) => {
        const items: ProjectListItem[] = [];
        let page = 1;
        let total = 0;
        do {
          const result = unwrapApiResult(
            await getProjects({ ...params, page, pageSize: 100 }, { signal }),
          );
          items.push(...result.items);
          total = result.total;
          if (result.items.length === 0) break;
          page += 1;
        } while (items.length < total);
        return items;
      },
    }),
  list: (params: ProjectListQuery) =>
    queryOptions({
      queryKey: projectKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjects(params, { signal })),
    }),
  kanbanColumn: (status: ProjectLifecycleStatus, filters: ProjectKanbanFilters) =>
    infiniteQueryOptions({
      queryKey: projectKeys.kanbanColumn(status, filters),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getProjects(
            { ...filters, status, page: pageParam, pageSize: KANBAN_PAGE_SIZE },
            { signal },
          ),
        ),
      getNextPageParam: nextPageOf,
    }),
  counts: (params: ProjectCountQuery) =>
    queryOptions({
      queryKey: projectKeys.counts(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectStatusCounts(params, { signal })),
    }),
  lookups: (params: ProjectLookupsQuery = {}) =>
    queryOptions({
      queryKey: projectKeys.lookups(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectLookups(params, { signal })),
      staleTime: 60_000,
      // Form tạo/sửa cần danh mục khách mới nhất sau khi tạo CRM customer.
      refetchOnMount: "always",
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: projectKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectById(id, { signal })),
    }),
  contract: (id: string) =>
    queryOptions({
      queryKey: projectKeys.contract(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectContract(id, { signal })),
    }),
  phases: (id: string) =>
    queryOptions({
      queryKey: projectKeys.phases(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectPhases(id, { signal })),
    }),
  phase: (id: string, phaseId: string) =>
    queryOptions({
      queryKey: projectKeys.phase(id, phaseId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectPhase(id, phaseId, { signal })),
    }),
  phaseFinances: (id: string, phaseId: string) =>
    infiniteQueryOptions({
      queryKey: projectKeys.phaseFinances(id, phaseId),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getPhaseFinances(
            id,
            phaseId,
            { page: pageParam, pageSize: HISTORY_PAGE_SIZE },
            { signal },
          ),
        ),
      getNextPageParam: nextPageOf,
    }),
  phaseFinanceLatest: (id: string, phaseId: string) =>
    queryOptions({
      queryKey: projectKeys.phaseFinanceLatest(id, phaseId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getLatestPhaseFinance(id, phaseId, { signal })),
    }),
  finances: (id: string) =>
    infiniteQueryOptions({
      queryKey: projectKeys.finances(id),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getProjectFinances(
            id,
            { page: pageParam, pageSize: HISTORY_PAGE_SIZE },
            { signal },
          ),
        ),
      getNextPageParam: nextPageOf,
    }),
  financeLatest: (id: string) =>
    queryOptions({
      queryKey: projectKeys.financeLatest(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getLatestProjectFinance(id, { signal })),
    }),
  progress: (id: string) =>
    infiniteQueryOptions({
      queryKey: projectKeys.progress(id),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getProgressReports(
            id,
            { page: pageParam, pageSize: HISTORY_PAGE_SIZE },
            { signal },
          ),
        ),
      getNextPageParam: nextPageOf,
    }),
  saasSubscriptions: (id: string, available: boolean) =>
    queryOptions({
      queryKey: projectKeys.saasSubscriptions(id, available),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectSaasSubscriptions(id, available, { signal })),
    }),
  overview: (id: string, params: ProjectOverviewQuery = {}) =>
    queryOptions({
      queryKey: projectKeys.overview(id, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectOverview(id, params, { signal })),
    }),
  phaseMilestones: (id: string, phaseId: number) =>
    queryOptions({
      queryKey: projectKeys.phaseMilestones(id, phaseId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getPhaseMilestones(id, phaseId, { signal })),
    }),
  documents: (id: string) =>
    queryOptions({
      queryKey: projectKeys.documents(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectDocuments(id, { signal })),
    }),
  financialDetails: (id: string) =>
    queryOptions({
      queryKey: projectKeys.financialDetails(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectFinancialDetails(id, { signal })),
    }),
  contractTerms: (id: string, params: ProjectContractTermsParams = {}) =>
    queryOptions({
      queryKey: projectKeys.contractTerms(id, params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectContractTerms(id, params, { signal })),
    }),
  addenda: (id: string, params: DossierListParams = {}) =>
    queryOptions({
      queryKey: projectKeys.addendaList(id, params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAddenda(id, params, { signal })),
    }),
  addendum: (id: string, addendumId: string) =>
    queryOptions({
      queryKey: projectKeys.addendum(id, addendumId),
      queryFn: async ({ signal }) => unwrapApiResult(await getAddendum(id, addendumId, { signal })),
    }),
  allocations: (id: string) =>
    queryOptions({
      queryKey: projectKeys.allocations(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getPhaseAllocations(id, { signal })),
    }),
  sows: (id: string, params: DossierListParams = {}) =>
    queryOptions({
      queryKey: projectKeys.sowsList(id, params),
      queryFn: async ({ signal }) => unwrapApiResult(await getSows(id, params, { signal })),
    }),
  sow: (id: string, sowId: string) =>
    queryOptions({
      queryKey: projectKeys.sow(id, sowId),
      queryFn: async ({ signal }) => unwrapApiResult(await getSow(id, sowId, { signal })),
    }),
  sowVersion: (id: string, sowId: string, versionId: string) =>
    queryOptions({
      queryKey: projectKeys.sowVersion(id, sowId, versionId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getSowVersion(id, sowId, versionId, { signal })),
    }),
  acceptances: (id: string, params: DossierListParams = {}) =>
    queryOptions({
      queryKey: projectKeys.acceptancesList(id, params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAcceptances(id, params, { signal })),
    }),
  acceptance: (id: string, acceptanceId: string) =>
    queryOptions({
      queryKey: projectKeys.acceptance(id, acceptanceId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getAcceptance(id, acceptanceId, { signal })),
    }),
  phaseDossier: (id: string, phaseId: string) =>
    queryOptions({
      queryKey: projectKeys.phaseDossier(id, phaseId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getPhaseDossier(id, phaseId, { signal })),
    }),
};
