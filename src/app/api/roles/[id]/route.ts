import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { RoleDetail } from "@/features/roles";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<RoleDetail>({
    request,
    backendPath: BackendApiPaths.ROLES.DETAIL(id),
    method: "GET",
  });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.ROLES.DETAIL(id),
    method: "PATCH",
    body: await readJson(request),
    successMessage: "validation.roles.roleUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.ROLES.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.roles.roleDeleted",
  });
}
