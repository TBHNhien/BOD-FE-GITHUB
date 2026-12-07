import type { NextRequest } from "next/server";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** PDF lưu private ở BE — BFF gắn token rồi stream về (quyền `AccountingDocument.ReadAll`). */
export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const download = request.nextUrl.searchParams.get("download") === "true";
  return forwardBackendBinary({
    request,
    backendPath: `${BackendApiPaths.ACCOUNTING_DOCUMENTS.FILE(id)}?download=${download}`,
  });
}
