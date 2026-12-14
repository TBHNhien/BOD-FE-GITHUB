import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getHrDashboard } from "../services/hr.service";
import type { ExecutiveDashboardFilterParams } from "../types/dashboard.type";

export const hrKeys = {
  all: ["dashboard", "hr"] as const,
  detail: (params: ExecutiveDashboardFilterParams) => [...hrKeys.all, params] as const,
};

export const hrQueries = {
  detail: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: hrKeys.detail(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getHrDashboard(params, { signal })),
      placeholderData: keepPreviousData,
    }),
};
