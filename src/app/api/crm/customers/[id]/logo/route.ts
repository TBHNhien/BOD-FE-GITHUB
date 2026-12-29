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
    backendPath: BackendApiPaths.CRM.CUSTOMER_LOGO(id),
  });
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson<{ logoFileId: number }>({
    request,
    backendPath: BackendApiPaths.CRM.CUSTOMER_LOGO(id),
    method: "POST",
    body: await request.formData(),
    successMessage: "validation.crm.customerLogoUpdated",
  });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.CRM.CUSTOMER_LOGO(id),
    method: "DELETE",
    successMessage: "validation.crm.customerLogoDeleted",
  });
}
