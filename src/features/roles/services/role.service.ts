import { roleScopedPermissions } from "@/shared/config/user-ai-permissions";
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

export const getRoleById = async (id: string | number, options?: RequestOptions) => {
  const response = await callApi<RoleDetail>(
    ApiRouters.ROLES.DETAIL(id),
    undefined,
    "get",
    options,
  );
  if (!response.result) return response;
  return {
    ...response,
    data: {
      ...response.data,
      rolePolicies: roleScopedPermissions(response.data.rolePolicies ?? []),
    },
  };
};

export const getRolePolicyCatalog = async (options?: RequestOptions) => {
  const response = await callApi<RolePolicyCatalogItem[]>(
    ApiRouters.ROLES.POLICY,
    undefined,
    "get",
    options,
  );
  if (!response.result) return response;
  return { ...response, data: roleScopedPermissions(response.data) };
};

export const createRole = (payload: RoleCreatePayload) =>
  callApi<null>(ApiRouters.ROLES.ROOT, payload, "post");

export const updateRole = (id: string | number, payload: RoleUpdatePayload) =>
  callApi<null>(ApiRouters.ROLES.DETAIL(id), payload, "patch");

export const deleteRole = (id: string | number) =>
  callApi<null>(ApiRouters.ROLES.DETAIL(id), undefined, "delete");
