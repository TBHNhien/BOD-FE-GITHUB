import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { PartnerItem } from "../types/partner.type";

export const getPartners = (q: string | undefined, options?: RequestOptions) =>
  callApi<PartnerItem[]>(ApiRouters.PARTNERS.ROOT, { q }, "get", options);
