import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { PbProjectDetail } from "../types/project-base.type";
import type { ProjectDashboardData, ProjectDashboardFilter } from "../types/project-dashboard.type";

export const getProjectDashboard = (params?: ProjectDashboardFilter, options?: RequestOptions) =>
  callApi<ProjectDashboardData>(ApiRouters.PROJECTS.DASHBOARD, params, "get", options);

export const getPbProjectDetail = (id: string, options?: RequestOptions) =>
  callApi<PbProjectDetail>(ApiRouters.PROJECT_BASE.DETAIL(id), undefined, "get", options);
