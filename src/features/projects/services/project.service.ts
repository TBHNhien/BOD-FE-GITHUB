import { ApiRouters } from "@/shared/api/api-routes";
import type { PartnerContact } from "@/features/partners";
import { callApi } from "@/shared/api/handle-api";
import type { PaginatedData, RequestOptions } from "@/shared/types/api.type";
import type {
  PhaseFinanceUpdatePayload,
  ProjectDossierMutationResult,
} from "../types/project-dossier.type";
import type {
  ProjectContract,
  ProjectContractWritePayload,
  ProjectCountQuery,
  ProjectCreatePayload,
  ProjectCreatedResult,
  ProjectDetail,
  ProjectFinancialDetails,
  ProjectFinanceSnapshot,
  ProjectListItem,
  ProjectListQuery,
  ProjectLookups,
  ProjectLookupsQuery,
  ProjectPartnerLink,
  ProjectPartnerLinkWriteItem,
  PhaseContractValueCheck,
  PhaseContractValueCheckPayload,
  ProjectPhase,
  ProjectPhaseCreatePayload,
  ProjectPhaseFinance,
  ProjectPhaseUpdatePayload,
  ProjectProductLink,
  ProjectSaasSubscription,
  ProjectProgressReport,
  ProjectProgressWritePayload,
  SaveProjectFinancialDetailsPayload,
  ProjectStatusCounts,
  ProjectStatusWritePayload,
  ProjectUpdatePayload,
} from "../types/project.type";

const clampPageSize = (pageSize: number | undefined): number | undefined => {
  if (pageSize === undefined) return undefined;
  return Math.min(100, Math.max(1, pageSize));
};

export const getProjectCustomerContacts = (customerId: number, options?: RequestOptions) =>
  callApi<PartnerContact[]>(
    ApiRouters.PROJECTS.CUSTOMER_CONTACTS(customerId),
    undefined,
    "get",
    options,
  );

export const getProjects = (params: ProjectListQuery, options?: RequestOptions) =>
  callApi<PaginatedData<ProjectListItem>>(
    ApiRouters.PROJECTS.ROOT,
    { ...params, pageSize: clampPageSize(params.pageSize) },
    "get",
    options,
  );

export const getProjectStatusCounts = (params: ProjectCountQuery, options?: RequestOptions) =>
  callApi<ProjectStatusCounts>(ApiRouters.PROJECTS.STATUS_COUNTS, params, "get", options);

export const getProjectLookups = (params?: ProjectLookupsQuery, options?: RequestOptions) =>
  callApi<ProjectLookups>(
    ApiRouters.PROJECTS.LOOKUPS,
    {
      ...params,
      excludeDraft: params?.excludeDraft ?? true,
      status: params?.status ?? "ACTIVE",
    },
    "get",
    options,
  );

export const getProjectById = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectDetail>(ApiRouters.PROJECTS.DETAIL(id), undefined, "get", options);

export const createProject = (payload: ProjectCreatePayload) =>
  callApi<ProjectCreatedResult>(ApiRouters.PROJECTS.ROOT, payload, "post");

export const updateProject = (id: string | number, payload: ProjectUpdatePayload) =>
  callApi<null>(ApiRouters.PROJECTS.DETAIL(id), payload, "put");

export const updateProjectStatus = (id: string | number, payload: ProjectStatusWritePayload) =>
  callApi<null>(ApiRouters.PROJECTS.STATUS(id), payload, "patch");

const withRevisionQuery = (url: string, expectedProjectRevision: number): string =>
  `${url}?expectedProjectRevision=${encodeURIComponent(String(expectedProjectRevision))}`;

export const deleteProject = (id: string | number, expectedProjectRevision: number) =>
  callApi<null>(
    withRevisionQuery(ApiRouters.PROJECTS.DETAIL(id), expectedProjectRevision),
    undefined,
    "delete",
  );

export const getProjectContract = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectContract | null>(ApiRouters.PROJECTS.CONTRACT(id), undefined, "get", options);

export const upsertProjectContract = (id: string | number, payload: ProjectContractWritePayload) =>
  callApi<ProjectContract>(ApiRouters.PROJECTS.CONTRACT(id), payload, "put");

export const getProjectPhases = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectPhase[]>(ApiRouters.PROJECTS.PHASES(id), undefined, "get", options);

export const getProjectPhase = (
  id: string | number,
  phaseId: string | number,
  options?: RequestOptions,
) => callApi<ProjectPhase>(ApiRouters.PROJECTS.PHASE(id, phaseId), undefined, "get", options);

export const createProjectPhase = (id: string | number, payload: ProjectPhaseCreatePayload) =>
  callApi<ProjectPhase>(ApiRouters.PROJECTS.PHASES(id), payload, "post");

export const checkPhaseContractValue = (
  id: string | number,
  payload: PhaseContractValueCheckPayload,
) =>
  callApi<PhaseContractValueCheck>(
    ApiRouters.PROJECTS.PHASE_CONTRACT_VALUE_CHECK(id),
    payload,
    "post",
  );

export const updateProjectPhase = (
  id: string | number,
  phaseId: string | number,
  payload: ProjectPhaseUpdatePayload,
) => callApi<ProjectPhase>(ApiRouters.PROJECTS.PHASE(id, phaseId), payload, "patch");

export const deleteProjectPhase = (
  id: string | number,
  phaseId: string | number,
  expectedProjectRevision: number,
) =>
  callApi<null>(
    withRevisionQuery(ApiRouters.PROJECTS.PHASE(id, phaseId), expectedProjectRevision),
    undefined,
    "delete",
  );

export const getPhaseFinances = (
  id: string | number,
  phaseId: string | number,
  params: { page?: number; pageSize?: number },
  options?: RequestOptions,
) =>
  callApi<PaginatedData<ProjectPhaseFinance>>(
    ApiRouters.PROJECTS.PHASE_FINANCES(id, phaseId),
    { ...params, pageSize: clampPageSize(params.pageSize) },
    "get",
    options,
  );

export const getLatestPhaseFinance = (
  id: string | number,
  phaseId: string | number,
  options?: RequestOptions,
) =>
  callApi<ProjectPhaseFinance | null>(
    ApiRouters.PROJECTS.PHASE_FINANCE_LATEST(id, phaseId),
    undefined,
    "get",
    options,
  );

export const updatePhaseFinance = (
  id: string | number,
  phaseId: string | number,
  payload: PhaseFinanceUpdatePayload,
) =>
  callApi<ProjectDossierMutationResult>(
    ApiRouters.PROJECTS.PHASE_FINANCE_UPDATES(id, phaseId),
    payload,
    "post",
  );

export const getProjectFinances = (
  id: string | number,
  params: { page?: number; pageSize?: number },
  options?: RequestOptions,
) =>
  callApi<PaginatedData<ProjectFinanceSnapshot>>(
    ApiRouters.PROJECTS.FINANCES(id),
    { ...params, pageSize: clampPageSize(params.pageSize) },
    "get",
    options,
  );

export const getProjectFinancialDetails = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectFinancialDetails | null>(
    ApiRouters.PROJECTS.FINANCIAL_DETAILS(id),
    undefined,
    "get",
    options,
  );

export const saveProjectFinancialDetails = (
  id: string | number,
  payload: SaveProjectFinancialDetailsPayload,
) => callApi<null>(ApiRouters.PROJECTS.FINANCIAL_DETAILS(id), payload, "post");

export const getLatestProjectFinance = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectFinanceSnapshot | null>(
    ApiRouters.PROJECTS.FINANCE_LATEST(id),
    undefined,
    "get",
    options,
  );

export const getProgressReports = (
  id: string | number,
  params: { page?: number; pageSize?: number },
  options?: RequestOptions,
) =>
  callApi<PaginatedData<ProjectProgressReport>>(
    ApiRouters.PROJECTS.PROGRESS_REPORTS(id),
    { ...params, pageSize: clampPageSize(params.pageSize) },
    "get",
    options,
  );

export const createProgressReport = (id: string | number, payload: ProjectProgressWritePayload) =>
  callApi<ProjectProgressReport>(ApiRouters.PROJECTS.PROGRESS_REPORTS(id), payload, "post");

export const getProjectProducts = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectProductLink[]>(ApiRouters.PROJECTS.PRODUCTS(id), undefined, "get", options);

/** `available=true`: thuê bao của khách hàng chính chưa gắn dự án nào (không gồm dòng đang gắn). */
export const getProjectSaasSubscriptions = (
  id: string | number,
  available: boolean,
  options?: RequestOptions,
) =>
  callApi<ProjectSaasSubscription[]>(
    ApiRouters.PROJECTS.SAAS_SUBSCRIPTIONS(id),
    available ? { available: true } : undefined,
    "get",
    options,
  );

/** PUT thay toàn bộ danh sách thuê bao đang gắn — gửi `[]` để gỡ hết. */
export const replaceProjectSaasSubscriptions = (
  id: string | number,
  subscriptionIds: number[],
  expectedProjectRevision: number,
) =>
  callApi<ProjectDossierMutationResult>(
    ApiRouters.PROJECTS.SAAS_SUBSCRIPTIONS(id),
    { expectedProjectRevision, subscriptionIds },
    "put",
  );

export const getProjectPartners = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectPartnerLink[]>(ApiRouters.PROJECTS.PARTNERS(id), undefined, "get", options);

export const replaceProjectPartners = (id: string | number, items: ProjectPartnerLinkWriteItem[]) =>
  callApi<null>(ApiRouters.PROJECTS.PARTNERS(id), { items }, "put");

export const uploadProjectLogo = (id: string | number, file: File) => {
  const formData = new FormData();
  formData.append("file", file, file.name);
  return callApi<{ logoFileId: number }>(ApiRouters.PROJECTS.LOGO(id), formData, "post");
};

export const deleteProjectLogo = (id: string | number) =>
  callApi<null>(ApiRouters.PROJECTS.LOGO(id), undefined, "delete");
