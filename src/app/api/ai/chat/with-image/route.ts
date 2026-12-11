import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

// Same budget as the text chat: BE waits up to 60s for the AI service, then answers 504 itself.
const UPSTREAM_TIMEOUT_MS = 75_000;

/** Câu hỏi kèm 1–5 ảnh (multipart). Giới hạn dung lượng do `proxyClientMaxBodySize` + BE kiểm soát. */
export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.AI_CHAT.WITH_IMAGE,
    method: "POST",
    body: await request.formData(),
    timeoutMs: UPSTREAM_TIMEOUT_MS,
  });
}
