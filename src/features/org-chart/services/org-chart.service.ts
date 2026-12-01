import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { BodUpsertPayload, OrgChartData } from "../types/org-chart.type";

export const getOrgChart = (options?: RequestOptions) =>
  callApi<OrgChartData>(ApiRouters.SETTINGS.ORG_CHART, undefined, "get", options);

export const createBodMember = (payload: BodUpsertPayload) =>
  callApi<null>(ApiRouters.SETTINGS.ORG_CHART_BOD, payload, "post");

export const updateBodMember = (id: number, payload: BodUpsertPayload) =>
  callApi<null>(ApiRouters.SETTINGS.ORG_CHART_BOD_DETAIL(id), payload, "put");

export const deleteBodMember = (id: number) =>
  callApi<null>(ApiRouters.SETTINGS.ORG_CHART_BOD_DETAIL(id), undefined, "delete");
