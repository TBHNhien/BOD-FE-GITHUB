import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
interface RouteContext {
  params: Promise<{ id: string }>;
}
export async function POST(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DOCUMENT_FILES(id),
    method: "POST",
    body: await request.formData(),
    timeoutMs: 120_000,
  });
}
