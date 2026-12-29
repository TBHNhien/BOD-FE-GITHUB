import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendBinary({
    request,
    backendPath: BackendApiPaths.PRODUCTS.LOGO(id),
  });
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson<{ logoFileId: number }>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.LOGO(id),
    method: "POST",
    body: await request.formData(),
    timeoutMs: 120_000,
    successMessage: "validation.products.productLogoUpdated",
  });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.LOGO(id),
    method: "DELETE",
    successMessage: "validation.products.productLogoDeleted",
  });
}
