import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getPbProjectDetail, getProjectDashboard } from "../services/project-base.service";
import type { ProjectDashboardFilter } from "../types/project-dashboard.type";

export const pbKeys = {
  all: ["project-base"] as const,
  dashboard: (params: ProjectDashboardFilter) => [...pbKeys.all, "dashboard", params] as const,
  detail: (id: string) => [...pbKeys.all, "detail", id] as const,
};

export const pbQueries = {
  dashboard: (params: ProjectDashboardFilter = {}) =>
    queryOptions({
      queryKey: pbKeys.dashboard(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectDashboard(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: pbKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getPbProjectDetail(id, { signal })),
    }),
};
