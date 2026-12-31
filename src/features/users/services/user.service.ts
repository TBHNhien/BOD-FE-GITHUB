import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import {
  userAiPermissionsResponseSchema,
  userAiPermissionsPayloadSchema,
  type UserAiPermissionsResponse,
  type UserAiPermissionsPayload,
} from "../schemas/user-ai-permissions.schema";
import type { ApiResponse } from "@/shared/types/api.type";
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

export const uploadUserAvatar = (id: string | number, file: File) => {
  const body = new FormData();
  body.set("file", file);
  return callApi<{ logoFileId: number }>(ApiRouters.USERS.AVATAR(id), body, "post", {
    timeout: 150_000,
  });
};

export const deleteUserAvatar = (id: string | number) =>
  callApi<{ logoFileId: number } | null>(ApiRouters.USERS.AVATAR(id), undefined, "delete");

/** Trả về mật khẩu mặc định mà BE vừa đặt. */
export const resetUserPassword = (id: string | number) =>
  callApi<string>(ApiRouters.USERS.RESET_PASSWORD(id), undefined, "post");

export const deleteUser = (id: string | number) =>
  callApi<null>(ApiRouters.USERS.DETAIL(id), undefined, "delete");

const validateAiPermissionsResult = (
  id: string | number,
  response: ApiResponse<UserAiPermissionsResponse>,
): ApiResponse<UserAiPermissionsResponse> => {
  if (!response.result) return response;
  const parsed = userAiPermissionsResponseSchema.safeParse(response.data);
  if (!parsed.success || String(parsed.data.userId) !== String(id)) {
    return {
      ...response,
      result: false,
      statusCode: 502,
      message: "validation.users.invalidAiPermissionsResponse",
    };
  }
  return { ...response, data: parsed.data };
};

export const getUserAiPermissions = async (id: string | number, options?: RequestOptions) =>
  validateAiPermissionsResult(
    id,
    await callApi<UserAiPermissionsResponse>(
      ApiRouters.USERS.AI_PERMISSIONS(id),
      undefined,
      "get",
      options,
    ),
  );

export const updateUserAiPermissions = async (
  id: string | number,
  payload: UserAiPermissionsPayload,
) =>
  validateAiPermissionsResult(
    id,
    await callApi<UserAiPermissionsResponse>(
      ApiRouters.USERS.AI_PERMISSIONS(id),
      userAiPermissionsPayloadSchema.parse(payload),
      "put",
    ),
  );
