import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getPartnerById, getPartners } from "../services/partner.service";
import type { PartnerListParams } from "../types/partner.type";

export const partnerKeys = {
  all: ["partners"] as const,
  lists: () => [...partnerKeys.all, "list"] as const,
  list: (params: PartnerListParams) => [...partnerKeys.lists(), params] as const,
  details: () => [...partnerKeys.all, "detail"] as const,
  detail: (id: string) => [...partnerKeys.details(), id] as const,
};

export const partnerQueries = {
  list: (params: PartnerListParams) =>
    queryOptions({
      queryKey: partnerKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getPartners(params, { signal })),
    }),

  detail: (id: string) =>
    queryOptions({
      queryKey: partnerKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getPartnerById(id, { signal })),
    }),
};
