import type { NextRequest } from "next/server";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** Xem PDF từ Điều Hành — chỉ cần `Dashboard.ExecutiveRead` (§5.2). */
export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendBinary({
    request,
    backendPath: `${BackendApiPaths.ACCOUNTING_DOCUMENTS.EXECUTIVE_FILE(id)}?download=false`,
  });
}
