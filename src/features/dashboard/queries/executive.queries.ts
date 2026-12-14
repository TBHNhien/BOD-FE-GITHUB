import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getExecutiveExtra } from "../services/executive.service";
import type { ExecutiveDashboardFilterParams } from "../types/dashboard.type";

export const executiveExtraQuery = (params: ExecutiveDashboardFilterParams) =>
  queryOptions({
    queryKey: ["dashboard", "executive-extra", params] as const,
    queryFn: async ({ signal }) => unwrapApiResult(await getExecutiveExtra(params, { signal })),
    placeholderData: keepPreviousData,
  });
