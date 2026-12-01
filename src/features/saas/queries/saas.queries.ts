import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getSaasMock } from "../services/saas.service";

export const saasKeys = {
  all: ["saas"] as const,
  mock: () => [...saasKeys.all, "mock"] as const,
};

export const saasQueries = {
  mock: () =>
    queryOptions({
      queryKey: saasKeys.mock(),
      queryFn: async ({ signal }) => unwrapApiResult(await getSaasMock({ signal })),
      staleTime: 5 * 60 * 1000,
    }),
};
