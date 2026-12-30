/** BFF xin link tải file lớn → BE `POST /api/documents/upload/init` (quyền `Document.Create` hoặc `Document.Update`). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.UPLOAD_INIT,
    method: "POST",
    body: await request.json().catch(() => ({})),
  });
}
