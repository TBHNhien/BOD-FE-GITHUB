/** BFF bật / tắt SharePoint → BE `PATCH /api/documents/sharepoint-config/toggle` (quyền `Document.Sync`). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

/** Khi bật, BE đồng bộ xong mới trả lời nên lâu hơn mức 28s mặc định. */
const TOGGLE_TIMEOUT_MS = 75_000;

export async function PATCH(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DOCUMENTS.TOGGLE_SHAREPOINT,
    method: "PATCH",
    body: await request.json().catch(() => ({})),
    timeoutMs: TOGGLE_TIMEOUT_MS,
  });
}
