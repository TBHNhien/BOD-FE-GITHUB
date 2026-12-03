import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  CreateOrgUnitPayload,
  CreateOrgUnitResult,
  OrgChartNode,
  OrgChartTreeParams,
  OrgUnitItem,
  OrgUnitListParams,
  UpdateOrgUnitHeadcountPayload,
  UpdateOrgUnitPayload,
} from "../types/org-chart.type";

export const getOrgChartTree = (params?: OrgChartTreeParams, options?: RequestOptions) =>
  callApi<OrgChartNode[]>(ApiRouters.ORG_CHART.ROOT, params, "get", options);

export const getOrgUnits = (params?: OrgUnitListParams, options?: RequestOptions) =>
  callApi<OrgUnitItem[]>(ApiRouters.ORG_CHART.UNITS, params, "get", options);

export const getOrgUnitById = (id: string | number, options?: RequestOptions) =>
  callApi<OrgUnitItem>(ApiRouters.ORG_CHART.UNIT_DETAIL(id), undefined, "get", options);

export const createOrgUnit = (payload: CreateOrgUnitPayload) =>
  callApi<CreateOrgUnitResult>(ApiRouters.ORG_CHART.UNITS, payload, "post");

export const updateOrgUnit = (id: string | number, payload: UpdateOrgUnitPayload) =>
  callApi<null>(ApiRouters.ORG_CHART.UNIT_DETAIL(id), payload, "put");

export const updateOrgUnitHeadcount = (
  id: string | number,
  payload: UpdateOrgUnitHeadcountPayload,
) => callApi<null>(ApiRouters.ORG_CHART.UNIT_HEADCOUNT(id), payload, "patch");

export const deleteOrgUnit = (id: string | number) =>
  callApi<null>(ApiRouters.ORG_CHART.UNIT_DETAIL(id), undefined, "delete");
