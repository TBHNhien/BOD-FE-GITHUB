import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getProjectById, getProjects } from "../services/project.service";
import type { ProjectFilterParams } from "../types/project.type";

export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params: ProjectFilterParams) => [...projectKeys.lists(), params] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
};

export const projectQueries = {
  list: (params: ProjectFilterParams) =>
    queryOptions({
      queryKey: projectKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjects(params, { signal })),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: projectKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectById(id, { signal })),
    }),
};
