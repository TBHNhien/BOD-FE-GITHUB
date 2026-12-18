import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  ResourceRole,
  ResourceRoleListParams,
  ResourceRoleUpsertPayload,
} from "../types/resource-role.type";

export const getResourceRoles = (params: ResourceRoleListParams, options?: RequestOptions) =>
  callApi<ResourceRole[]>(ApiRouters.RESOURCE_ROLES.ROOT, params, "get", options);

export const getResourceRoleById = (id: string | number, options?: RequestOptions) =>
  callApi<ResourceRole>(ApiRouters.RESOURCE_ROLES.DETAIL(id), undefined, "get", options);

export const createResourceRole = (payload: ResourceRoleUpsertPayload) =>
  callApi<ResourceRole>(ApiRouters.RESOURCE_ROLES.ROOT, payload, "post");

export const updateResourceRole = (id: string | number, payload: ResourceRoleUpsertPayload) =>
  callApi<ResourceRole>(ApiRouters.RESOURCE_ROLES.DETAIL(id), payload, "put");

export const deleteResourceRole = (id: string | number) =>
  callApi<null>(ApiRouters.RESOURCE_ROLES.DETAIL(id), undefined, "delete");
