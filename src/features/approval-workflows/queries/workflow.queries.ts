import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getWorkflowById, getWorkflowList } from "../services/workflow.service";

export const workflowKeys = {
  all: ["approval-workflows"] as const,
  list: () => [...workflowKeys.all, "list"] as const,
  detail: (id: string) => [...workflowKeys.all, "detail", id] as const,
};

export const workflowQueries = {
  list: () =>
    queryOptions({
      queryKey: workflowKeys.list(),
      queryFn: async ({ signal }) => unwrapApiResult(await getWorkflowList({ signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: workflowKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getWorkflowById(id, { signal })),
    }),
};
