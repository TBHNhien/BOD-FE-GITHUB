import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getRoleById, getRoleList, getRolePolicyCatalog } from "../services/role.service";
import type { RoleListParams } from "../types/role.type";

export const roleKeys = {
  all: ["roles"] as const,
  lists: () => [...roleKeys.all, "list"] as const,
  list: (params: RoleListParams) => [...roleKeys.lists(), params] as const,
  details: () => [...roleKeys.all, "detail"] as const,
  detail: (id: string) => [...roleKeys.details(), id] as const,
  policies: () => [...roleKeys.all, "policy-catalog"] as const,
};

export const roleQueries = {
  list: (params: RoleListParams) =>
    queryOptions({
      queryKey: roleKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getRoleList(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: roleKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getRoleById(id, { signal })),
    }),
  policies: () =>
    queryOptions({
      queryKey: roleKeys.policies(),
      queryFn: async ({ signal }) => unwrapApiResult(await getRolePolicyCatalog({ signal })),
      staleTime: 5 * 60_000,
    }),
};
