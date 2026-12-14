import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getGeneralMock } from "../services/general.service";
import type { ExecutiveDashboardFilterParams } from "../types/dashboard.type";

export const generalKeys = {
  all: ["dashboard", "general"] as const,
  mock: (params: ExecutiveDashboardFilterParams) => [...generalKeys.all, params] as const,
};

export const generalQueries = {
  mock: (params: ExecutiveDashboardFilterParams) =>
    queryOptions({
      queryKey: generalKeys.mock(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getGeneralMock(params, { signal })),
      placeholderData: keepPreviousData,
    }),
};
