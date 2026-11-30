import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getCrmBundle } from "../services/crm.service";

export const crmKeys = {
  all: ["crm"] as const,
  bundle: () => [...crmKeys.all, "bundle"] as const,
};

export const crmQueries = {
  bundle: () =>
    queryOptions({
      queryKey: crmKeys.bundle(),
      queryFn: async ({ signal }) => unwrapApiResult(await getCrmBundle({ signal })),
    }),
};
