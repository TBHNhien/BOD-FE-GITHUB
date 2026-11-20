import type { PartnerListResult } from "@/features/partners";
import type { ProductListResult } from "@/features/products";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { PaginatedData, RequestOptions } from "@/shared/types/api.type";
import type {
  ProjectCountQuery,
  ProjectDetail,
  ProjectFinanceSnapshot,
  ProjectFinanceWritePayload,
  ProjectListItem,
  ProjectListQuery,
  ProjectLookups,
  ProjectPartnerLink,
  ProjectPartnerLinkWriteItem,
  ProjectProductLink,
  ProjectProductLinkWriteItem,
  ProjectProgressReport,
  ProjectProgressWritePayload,
  ProjectStatusCounts,
  ProjectStatusWritePayload,
  ProjectUpsertPayload,
} from "../types/project.type";

const clampPageSize = (pageSize: number | undefined): number | undefined => {
  if (pageSize === undefined) return undefined;
  return Math.min(100, Math.max(1, pageSize));
};

export const getProjects = (params: ProjectListQuery, options?: RequestOptions) =>
  callApi<PaginatedData<ProjectListItem>>(
    ApiRouters.PROJECTS.ROOT,
    { ...params, pageSize: clampPageSize(params.pageSize) },
    "get",
    options,
  );

export const getProjectStatusCounts = (params: ProjectCountQuery, options?: RequestOptions) =>
  callApi<ProjectStatusCounts>(ApiRouters.PROJECTS.STATUS_COUNTS, params, "get", options);

export const getProjectLookups = (options?: RequestOptions) =>
  callApi<ProjectLookups>(ApiRouters.PROJECTS.LOOKUPS, undefined, "get", options);

export const getProjectById = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectDetail>(ApiRouters.PROJECTS.DETAIL(id), undefined, "get", options);

export const createProject = (payload: ProjectUpsertPayload) =>
  callApi<null>(ApiRouters.PROJECTS.ROOT, payload, "post");

export const updateProject = (id: string | number, payload: ProjectUpsertPayload) =>
  callApi<null>(ApiRouters.PROJECTS.DETAIL(id), payload, "put");

export const updateProjectStatus = (id: string | number, payload: ProjectStatusWritePayload) =>
  callApi<null>(ApiRouters.PROJECTS.STATUS(id), payload, "patch");

export const deleteProject = (id: string | number) =>
  callApi<null>(ApiRouters.PROJECTS.DETAIL(id), undefined, "delete");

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

export const getLatestProjectFinance = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectFinanceSnapshot | null>(
    ApiRouters.PROJECTS.FINANCE_LATEST(id),
    undefined,
    "get",
    options,
  );

export const createProjectFinance = (id: string | number, payload: ProjectFinanceWritePayload) =>
  callApi<ProjectFinanceSnapshot>(ApiRouters.PROJECTS.FINANCES(id), payload, "post");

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

export const replaceProjectProducts = (id: string | number, items: ProjectProductLinkWriteItem[]) =>
  callApi<null>(ApiRouters.PROJECTS.PRODUCTS(id), { items }, "put");

export const getProjectPartners = (id: string | number, options?: RequestOptions) =>
  callApi<ProjectPartnerLink[]>(ApiRouters.PROJECTS.PARTNERS(id), undefined, "get", options);

export const replaceProjectPartners = (id: string | number, items: ProjectPartnerLinkWriteItem[]) =>
  callApi<null>(ApiRouters.PROJECTS.PARTNERS(id), { items }, "put");

export const LINK_OPTION_PAGE_SIZE = 10;

/** Nguồn chọn đối tác khi gắn vào dự án — cần quyền `Partner.ReadAll`, tìm bằng `q`. */
export const searchPartnerOptions = (q: string, page: number, options?: RequestOptions) =>
  callApi<PartnerListResult>(
    ApiRouters.PARTNERS.ROOT,
    { q: q || undefined, page, pageSize: LINK_OPTION_PAGE_SIZE, sortBy: "name", sortDir: "asc" },
    "get",
    options,
  );

/** Nguồn chọn sản phẩm khi gắn vào dự án — cần quyền `Product.ReadAll`, tìm bằng `search`. */
export const searchProductOptions = (search: string, page: number, options?: RequestOptions) =>
  callApi<ProductListResult>(
    ApiRouters.PRODUCTS.ROOT,
    { search: search || undefined, page, pageSize: LINK_OPTION_PAGE_SIZE },
    "get",
    options,
  );
