import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  WorkflowCreatePayload,
  WorkflowListResult,
  WorkflowPatch,
  WorkflowProcess,
} from "../types/workflow.type";

export const getWorkflowList = (options?: RequestOptions) =>
  callApi<WorkflowListResult>(ApiRouters.SETTINGS.WORKFLOWS, undefined, "get", options);

export const getWorkflowById = (id: number | string, options?: RequestOptions) =>
  callApi<WorkflowProcess>(ApiRouters.SETTINGS.WORKFLOW_DETAIL(id), undefined, "get", options);

export const createWorkflow = (payload: WorkflowCreatePayload) =>
  callApi<WorkflowProcess>(ApiRouters.SETTINGS.WORKFLOWS, payload, "post");

export const updateWorkflow = (id: number, patch: WorkflowPatch) =>
  callApi<null>(ApiRouters.SETTINGS.WORKFLOW_DETAIL(id), patch, "put");

export const deleteWorkflow = (id: number) =>
  callApi<null>(ApiRouters.SETTINGS.WORKFLOW_DETAIL(id), undefined, "delete");
