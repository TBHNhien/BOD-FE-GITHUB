import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { readJson } from "@/app/api/_bff/read-json";
interface RouteContext {
  params: Promise<{ id: string; documentId: string }>;
}
export async function GET(request: NextRequest, { params }: RouteContext) {
  const { id, documentId } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DOCUMENT(id, documentId),
    method: "GET",
  });
}
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const { id, documentId } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DOCUMENT(id, documentId),
    method: "PATCH",
    body: await readJson(request),
  });
}
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  const { id, documentId } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DOCUMENT(id, documentId),
    method: "DELETE",
  });
}
