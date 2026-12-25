import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** Link nhúng xem trước của Microsoft (`EMBED_URL`) hoặc báo dùng route `/file` (`FILE_STREAM`). */
export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson({ request, backendPath: BackendApiPaths.DOCUMENTS.PREVIEW(id) });
}
