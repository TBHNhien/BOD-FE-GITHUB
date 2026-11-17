import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { PaginatedData, RequestOptions } from "@/shared/types/api.type";
import type { ProjectFormValues } from "../schemas/project.schema";
import type { ProjectFilterParams, ProjectRecord } from "../types/project.type";

export const getProjects = (params: ProjectFilterParams, options?: RequestOptions) =>
  callApi<PaginatedData<ProjectRecord>>(ApiRouters.PROJECTS.ROOT, params, "get", options);

export const getProjectById = (id: string, options?: RequestOptions) =>
  callApi<ProjectRecord>(ApiRouters.PROJECTS.DETAIL(id), undefined, "get", options);

export const createProject = (payload: ProjectFormValues) =>
  callApi<ProjectRecord>(ApiRouters.PROJECTS.ROOT, payload, "post");

export const updateProject = (id: string, payload: ProjectFormValues) =>
  callApi<ProjectRecord>(ApiRouters.PROJECTS.DETAIL(id), payload, "put");

export const deleteProject = (id: string) =>
  callApi<{ id: string }>(ApiRouters.PROJECTS.DETAIL(id), undefined, "delete");
