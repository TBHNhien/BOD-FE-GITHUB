import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
interface RouteContext {
  params: Promise<{ id: string; fileId: string }>;
}
export async function GET(request: NextRequest, { params }: RouteContext) {
  const { id, fileId } = await params;
  const query = new URLSearchParams({
    inline: String(request.nextUrl.searchParams.get("inline") === "true"),
  });
  const response = await forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.PRODUCTS.DOCUMENT_FILE_DOWNLOAD_URL(id, fileId)}?${query}`,
  });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
