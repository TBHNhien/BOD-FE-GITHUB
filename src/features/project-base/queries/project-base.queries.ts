import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getPbPortfolio, getPbProjectDetail } from "../services/project-base.service";

export const pbKeys = {
  all: ["project-base"] as const,
  portfolio: () => [...pbKeys.all, "portfolio"] as const,
  detail: (id: string) => [...pbKeys.all, "detail", id] as const,
};

export const pbQueries = {
  portfolio: () =>
    queryOptions({
      queryKey: pbKeys.portfolio(),
      queryFn: async ({ signal }) => unwrapApiResult(await getPbPortfolio({ signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: pbKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getPbProjectDetail(id, { signal })),
    }),
};
