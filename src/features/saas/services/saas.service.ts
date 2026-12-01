import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { SaasMockBundle } from "../saas.mock";

export const getSaasMock = (options?: RequestOptions) =>
  callApi<SaasMockBundle>(ApiRouters.SAAS.MOCK, undefined, "get", options);
