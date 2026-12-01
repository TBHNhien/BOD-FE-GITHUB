import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getOrgChart } from "../services/org-chart.service";

export const orgChartKeys = {
  all: ["org-chart"] as const,
};

export const orgChartQueries = {
  detail: () =>
    queryOptions({
      queryKey: orgChartKeys.all,
      queryFn: async ({ signal }) => unwrapApiResult(await getOrgChart({ signal })),
    }),
};
