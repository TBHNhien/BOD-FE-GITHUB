import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  UserCreatePayload,
  UserDetail,
  UserListParams,
  UserListResult,
  UserUpdatePayload,
} from "../types/user.type";

export const getUserList = (params: UserListParams, options?: RequestOptions) =>
  callApi<UserListResult>(
    ApiRouters.USERS.ROOT,
    {
      q: params.q,
      status: params.status === undefined ? undefined : String(params.status),
      roleId: params.roleId,
      page: params.page,
      pageSize: params.pageSize,
    },
    "get",
    options,
  );

export const getUserById = (id: string | number, options?: RequestOptions) =>
  callApi<UserDetail>(ApiRouters.USERS.DETAIL(id), undefined, "get", options);

export const createUser = (payload: UserCreatePayload) =>
  callApi<null>(ApiRouters.USERS.ROOT, payload, "post");

export const updateUser = (id: string | number, payload: UserUpdatePayload) =>
  callApi<null>(ApiRouters.USERS.DETAIL(id), payload, "patch");

export const deleteUser = (id: string | number) =>
  callApi<null>(ApiRouters.USERS.DETAIL(id), undefined, "delete");
