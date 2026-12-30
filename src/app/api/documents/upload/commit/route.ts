/** BFF tạo tài liệu từ file đã lên kho lưu trữ → BE `POST /api/documents/upload/commit` (quyền `Document.Create`). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.UPLOAD_COMMIT,
    method: "POST",
    body: await request.json().catch(() => ({})),
  });
}
