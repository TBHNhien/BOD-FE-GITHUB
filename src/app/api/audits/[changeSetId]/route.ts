import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { AuditLogChangeSetDetail } from "@/features/audit-logs";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ changeSetId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { changeSetId } = await context.params;
  return forwardBackendJson<AuditLogChangeSetDetail, AuditLogChangeSetDetail>({
    request,
    backendPath: BackendApiPaths.AUDITS.DETAIL(changeSetId),
    method: "GET",
  });
}
