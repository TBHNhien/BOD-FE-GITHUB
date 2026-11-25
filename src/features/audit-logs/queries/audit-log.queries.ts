import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getAuditLogByChangeSetId,
  getAuditLogFilters,
  getAuditLogList,
} from "../services/audit-log.service";
import type { AuditLogListParams } from "../types/audit-log.type";

export const auditLogKeys = {
  all: ["audits"] as const,
  lists: () => [...auditLogKeys.all, "list"] as const,
  list: (params: AuditLogListParams) => [...auditLogKeys.lists(), params] as const,
  filters: () => [...auditLogKeys.all, "filters"] as const,
  details: () => [...auditLogKeys.all, "detail"] as const,
  detail: (changeSetId: string) => [...auditLogKeys.details(), changeSetId] as const,
};

export const auditLogQueries = {
  list: (params: AuditLogListParams) =>
    queryOptions({
      queryKey: auditLogKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAuditLogList(params, { signal })),
    }),
  filters: () =>
    queryOptions({
      queryKey: auditLogKeys.filters(),
      queryFn: async ({ signal }) => unwrapApiResult(await getAuditLogFilters({ signal })),
      staleTime: 60_000,
    }),
  detail: (changeSetId: string) =>
    queryOptions({
      queryKey: auditLogKeys.detail(changeSetId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getAuditLogByChangeSetId(changeSetId, { signal })),
      enabled: Boolean(changeSetId),
    }),
};
