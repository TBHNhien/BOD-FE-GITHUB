import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { CrmBundle } from "../crm-demo.data";

export const getCrmBundle = (options?: RequestOptions) =>
  callApi<CrmBundle>(ApiRouters.CRM.BUNDLE, undefined, "get", options);
