/** BFF thay file của tài liệu upload tay → BE `PUT /api/documents/{id}/upload/commit` (quyền `Document.Update`). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.UPLOAD_COMMIT_REPLACE(id),
    method: "PUT",
    body: await request.json().catch(() => ({})),
  });
}
