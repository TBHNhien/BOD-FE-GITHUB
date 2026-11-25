import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { AuditLogListItem, AuditLogListResult } from "@/features/audit-logs";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendPagedAudits {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: AuditLogListItem[];
}

const SCALAR_PARAMS = [
  "search",
  "category",
  "entityId",
  "fieldName",
  "creatorId",
  "changeSetId",
  "ipAddress",
  "fromDate",
  "toDate",
  "sortDirection",
] as const;

const ARRAY_PARAMS = ["actions", "entityTables"] as const;

const appendCsvParam = (target: URLSearchParams, key: string, raw: string | null) => {
  const value = raw?.trim();
  if (!value) return;
  for (const part of value.split(",")) {
    const item = part.trim();
    if (item) target.append(key, item);
  }
};

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");

  for (const key of SCALAR_PARAMS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }
  for (const key of ARRAY_PARAMS) {
    appendCsvParam(forwarded, key, sp.get(key));
  }

  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedAudits, AuditLogListResult>({
    request,
    backendPath: `${BackendApiPaths.AUDITS.ROOT}${buildQueryString(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: (raw) => ({
      items: Array.isArray(raw.items) ? raw.items : [],
      page: raw.page ?? 1,
      pageSize: raw.size ?? 10,
      total: raw.total ?? 0,
      totalPages: raw.totalPages ?? 0,
    }),
  });
}
