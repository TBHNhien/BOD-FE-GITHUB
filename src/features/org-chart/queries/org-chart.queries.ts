import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getOrgChartTree, getOrgUnitById, getOrgUnits } from "../services/org-chart.service";
import type { OrgChartTreeParams, OrgUnitListParams } from "../types/org-chart.type";
import { withCeoHeadcount, withCeoHeadcountInTree } from "../utils/org-chart.tree";

export const orgChartKeys = {
  all: ["org-chart"] as const,
  trees: () => [...orgChartKeys.all, "tree"] as const,
  tree: (params: OrgChartTreeParams = {}) => [...orgChartKeys.trees(), params] as const,
  units: () => [...orgChartKeys.all, "units"] as const,
  unitList: (params: OrgUnitListParams = {}) => [...orgChartKeys.units(), params] as const,
  detail: (id: string) => [...orgChartKeys.all, "detail", id] as const,
};

export const refreshOrgChart = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({ queryKey: orgChartKeys.all });

export const orgChartQueries = {
  tree: (params: OrgChartTreeParams = {}) =>
    queryOptions({
      queryKey: orgChartKeys.tree(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getOrgChartTree(params, { signal })).map(withCeoHeadcountInTree),
    }),
  units: (params: OrgUnitListParams = {}) =>
    queryOptions({
      queryKey: orgChartKeys.unitList(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getOrgUnits(params, { signal })).map(withCeoHeadcount),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: orgChartKeys.detail(id),
      queryFn: async ({ signal }) =>
        withCeoHeadcount(unwrapApiResult(await getOrgUnitById(id, { signal }))),
    }),
};
