import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  RoleCreatePayload,
  RoleDetail,
  RoleListParams,
  RoleListResult,
  RolePolicyCatalogItem,
  RoleUpdatePayload,
} from "../types/role.type";

export const getRoleList = (params: RoleListParams, options?: RequestOptions) =>
  callApi<RoleListResult>(ApiRouters.ROLES.ROOT, params, "get", options);

export const getRoleById = (id: string | number, options?: RequestOptions) =>
  callApi<RoleDetail>(ApiRouters.ROLES.DETAIL(id), undefined, "get", options);

export const getRolePolicyCatalog = (options?: RequestOptions) =>
  callApi<RolePolicyCatalogItem[]>(ApiRouters.ROLES.POLICY, undefined, "get", options);

export const createRole = (payload: RoleCreatePayload) =>
  callApi<null>(ApiRouters.ROLES.ROOT, payload, "post");

export const updateRole = (id: string | number, payload: RoleUpdatePayload) =>
  callApi<null>(ApiRouters.ROLES.DETAIL(id), payload, "patch");

export const deleteRole = (id: string | number) =>
  callApi<null>(ApiRouters.ROLES.DETAIL(id), undefined, "delete");
