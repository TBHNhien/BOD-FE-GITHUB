import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { AuditLogFilterOptions } from "@/features/audit-logs";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<AuditLogFilterOptions, AuditLogFilterOptions>({
    request,
    backendPath: BackendApiPaths.AUDITS.FILTERS,
    method: "GET",
    transformData: (raw) => ({
      actions: Array.isArray(raw.actions) ? raw.actions : [],
      categories: Array.isArray(raw.categories) ? raw.categories : [],
      entityTables: Array.isArray(raw.entityTables) ? raw.entityTables : [],
    }),
  });
}
