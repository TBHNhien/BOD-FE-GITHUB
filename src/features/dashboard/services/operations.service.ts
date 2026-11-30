import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { OperationsExtraData } from "../types/operations.type";

/** MOCK: BE chưa có endpoint — đổi sang `/api/dashboard/operations` khi BE xong. */
export const getOperationsExtra = (options?: RequestOptions) =>
  callApi<OperationsExtraData>(ApiRouters.OVERVIEW.OPERATIONS, undefined, "get", options);
