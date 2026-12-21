import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ conversationId: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { conversationId } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.AI_CHAT.CONVERSATION(conversationId),
    method: "PATCH",
    body: await readJson(request),
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { conversationId } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.AI_CHAT.CONVERSATION(conversationId),
    method: "DELETE",
  });
}
