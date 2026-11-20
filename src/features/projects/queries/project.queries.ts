import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getLatestProjectFinance,
  getProgressReports,
  getProjectById,
  getProjectFinances,
  getProjectLookups,
  getProjects,
  getProjectStatusCounts,
  searchPartnerOptions,
} from "../services/project.service";
import type { ProjectCountQuery, ProjectListQuery } from "../types/project.type";

export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params: ProjectListQuery) => [...projectKeys.lists(), params] as const,
  counts: (params: ProjectCountQuery) => [...projectKeys.all, "counts", params] as const,
  lookups: () => [...projectKeys.all, "lookups"] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
  finances: (id: string) => [...projectKeys.detail(id), "finances"] as const,
  financeLatest: (id: string) => [...projectKeys.detail(id), "finance-latest"] as const,
  progress: (id: string) => [...projectKeys.detail(id), "progress"] as const,
  partnerOptions: (q: string) => [...projectKeys.all, "partner-options", q] as const,
};

export const projectQueries = {
  list: (params: ProjectListQuery) =>
    queryOptions({
      queryKey: projectKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjects(params, { signal })),
    }),
  counts: (params: ProjectCountQuery) =>
    queryOptions({
      queryKey: projectKeys.counts(params),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectStatusCounts(params, { signal })),
    }),
  lookups: () =>
    queryOptions({
      queryKey: projectKeys.lookups(),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectLookups({ signal })),
      staleTime: 60_000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: projectKeys.detail(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectById(id, { signal })),
    }),
  finances: (id: string) =>
    queryOptions({
      queryKey: projectKeys.finances(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProjectFinances(id, { page: 1, pageSize: 10 }, { signal })),
    }),
  financeLatest: (id: string) =>
    queryOptions({
      queryKey: projectKeys.financeLatest(id),
      queryFn: async ({ signal }) => unwrapApiResult(await getLatestProjectFinance(id, { signal })),
    }),
  progress: (id: string) =>
    queryOptions({
      queryKey: projectKeys.progress(id),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getProgressReports(id, { page: 1, pageSize: 10 }, { signal })),
    }),
  partnerOptions: (q: string) =>
    queryOptions({
      queryKey: projectKeys.partnerOptions(q),
      queryFn: async ({ signal }) => unwrapApiResult(await searchPartnerOptions(q, { signal })),
      staleTime: 30_000,
    }),
};
