import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getRiskOverview } from "../services/risk.service";

export const riskQueries = {
  overview: () =>
    queryOptions({
      queryKey: ["dashboard", "risk"] as const,
      queryFn: async ({ signal }) => unwrapApiResult(await getRiskOverview({ signal })),
    }),
};
