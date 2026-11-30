import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getStrategyOverview } from "../services/strategy.service";

export const strategyQueries = {
  overview: () =>
    queryOptions({
      queryKey: ["dashboard", "strategy"] as const,
      queryFn: async ({ signal }) => unwrapApiResult(await getStrategyOverview({ signal })),
    }),
};
