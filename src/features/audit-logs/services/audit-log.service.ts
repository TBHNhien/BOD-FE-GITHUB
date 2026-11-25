import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  AuditLogChangeSetDetail,
  AuditLogFilterOptions,
  AuditLogListParams,
  AuditLogListResult,
} from "../types/audit-log.type";
import { joinCsv, toAuditApiDateTime } from "../utils/audit-log.display";

export const getAuditLogList = (params: AuditLogListParams, options?: RequestOptions) =>
  callApi<AuditLogListResult>(
    ApiRouters.AUDITS.ROOT,
    {
      search: params.search,
      category: params.category && params.category !== "all" ? params.category : undefined,
      actions: params.actions?.length ? joinCsv(params.actions) : undefined,
      entityTables: params.entityTables?.length ? joinCsv(params.entityTables) : undefined,
      entityId: params.entityId,
      fieldName: params.fieldName,
      creatorId: params.creatorId,
      changeSetId: params.changeSetId,
      ipAddress: params.ipAddress,
      fromDate: params.fromDate,
      toDate: params.toDate,
      sortDirection: params.sortDirection,
      page: params.page,
      pageSize: params.pageSize,
    },
    "get",
    options,
  );

export const getAuditLogFilters = (options?: RequestOptions) =>
  callApi<AuditLogFilterOptions>(ApiRouters.AUDITS.FILTERS, undefined, "get", options);

export const getAuditLogByChangeSetId = (changeSetId: string, options?: RequestOptions) =>
  callApi<AuditLogChangeSetDetail>(
    ApiRouters.AUDITS.DETAIL(changeSetId),
    undefined,
    "get",
    options,
  );

/** Chuẩn hoá ngày URL → ISO trước khi gọi list. */
export const toAuditListQuery = (
  params: Omit<AuditLogListParams, "fromDate" | "toDate"> & {
    from?: string;
    to?: string;
  },
): AuditLogListParams => ({
  search: params.search,
  category: params.category,
  actions: params.actions,
  entityTables: params.entityTables,
  entityId: params.entityId,
  fieldName: params.fieldName,
  creatorId: params.creatorId,
  changeSetId: params.changeSetId,
  ipAddress: params.ipAddress,
  fromDate: toAuditApiDateTime(params.from, "start"),
  toDate: toAuditApiDateTime(params.to, "end"),
  sortDirection: params.sortDirection,
  page: params.page,
  pageSize: params.pageSize,
});
