import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getResourceRoleById, getResourceRoles } from "../services/resource-role.service";
import type { ResourceRoleListParams } from "../types/resource-role.type";

export const resourceRoleKeys = {
  all: ["resource-roles"] as const,
  lists: () => [...resourceRoleKeys.all, "list"] as const,
  list: (params: ResourceRoleListParams) => [...resourceRoleKeys.lists(), params] as const,
  details: () => [...resourceRoleKeys.all, "detail"] as const,
  detail: (id: string) => [...resourceRoleKeys.details(), id] as const,
};

/**
 * Đổi đơn giá mặc định → BE tính lại chi phí nhân sự của mọi dự án đang theo giá chuẩn,
 * nên sau khi ghi phải làm mới cả Dự án (lookups, chi tiết, tổng quan) và dashboard.
 */
const RESOURCE_ROLE_CONSUMER_ROOTS = [
  resourceRoleKeys.all,
  ["projects"],
  ["project-base"],
  ["dashboard"],
] as const;

export const refreshResourceRoleConsumers = (queryClient: QueryClient) =>
  Promise.all(
    RESOURCE_ROLE_CONSUMER_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );

export const resourceRoleQueries = {
  list: (params: ResourceRoleListParams) =>
    queryOptions({
      queryKey: resourceRoleKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getResourceRoles(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: resourceRoleKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getResourceRoleById(id, { signal })),
    }),
};
