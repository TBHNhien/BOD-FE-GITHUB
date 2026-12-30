import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getUserById, getUserList, getUserAiPermissions } from "../services/user.service";
import type { UserListParams } from "../types/user.type";

export const userKeys = {
  all: ["users"] as const,
  aiPermissions: (id: string) => [...userKeys.all, "ai-permissions", id] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: (params: UserListParams) => [...userKeys.lists(), params] as const,
  details: () => [...userKeys.all, "detail"] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

export const userQueries = {
  aiPermissions: (id: string) =>
    queryOptions({
      queryKey: userKeys.aiPermissions(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getUserAiPermissions(id, { signal })),
    }),
  list: (params: UserListParams) =>
    queryOptions({
      queryKey: userKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getUserList(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: userKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getUserById(id, { signal })),
    }),
};
