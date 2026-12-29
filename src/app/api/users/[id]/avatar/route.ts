import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { forwardBackendBinary } from "@/app/api/_bff/forward-backend-binary";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendBinary({ request, backendPath: BackendApiPaths.USERS.AVATAR(id) });
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson<{ logoFileId: number }>({
    request,
    backendPath: BackendApiPaths.USERS.AVATAR(id),
    method: "POST",
    body: await request.formData(),
    successMessage: "validation.users.avatarUpdated",
  });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.USERS.AVATAR(id),
    method: "DELETE",
    successMessage: "validation.users.avatarDeleted",
  });
}
