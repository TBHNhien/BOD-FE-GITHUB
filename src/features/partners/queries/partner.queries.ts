import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getPartners } from "../services/partner.service";

export const partnerKeys = {
  all: ["partners"] as const,
  lists: () => [...partnerKeys.all, "list"] as const,
  list: (q?: string) => [...partnerKeys.lists(), q ?? ""] as const,
};

export const partnerQueries = {
  list: (q?: string) =>
    queryOptions({
      queryKey: partnerKeys.list(q),
      queryFn: async ({ signal }) => unwrapApiResult(await getPartners(q, { signal })),
    }),
};
