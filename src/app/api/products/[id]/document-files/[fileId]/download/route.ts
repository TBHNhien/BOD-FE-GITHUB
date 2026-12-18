import type { NextRequest } from "next/server";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string; fileId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id, fileId } = await context.params;
  return forwardBackendBinary({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DOCUMENT_FILE_DOWNLOAD(id, fileId),
  });
}
