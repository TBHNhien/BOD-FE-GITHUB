import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { ExecutiveExtraData } from "../types/executive.type";

/** MOCK: BE chưa có endpoint — đổi sang `/api/dashboard/executive/extra` khi BE xong. */
export const getExecutiveExtra = (options?: RequestOptions) =>
  callApi<ExecutiveExtraData>(ApiRouters.OVERVIEW.EXECUTIVE_EXTRA, undefined, "get", options);
