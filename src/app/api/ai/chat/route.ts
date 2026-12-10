import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

// BE waits up to `AiChat:TimeoutSeconds` (60s) for the AI service, then answers 504 itself.
// Cutting at the default 20s would drop an answer the BE still saves to history.
const UPSTREAM_TIMEOUT_MS = 75_000;

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.AI_CHAT.ROOT,
    method: "POST",
    body: await readJson(request),
    timeoutMs: UPSTREAM_TIMEOUT_MS,
  });
}
