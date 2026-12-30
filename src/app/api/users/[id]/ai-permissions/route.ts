import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { UserAiPermissionsResponse } from "@/features/users";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<UserAiPermissionsResponse>({
    request,
    backendPath: BackendApiPaths.USERS.AI_PERMISSIONS(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<UserAiPermissionsResponse>({
    request,
    backendPath: BackendApiPaths.USERS.AI_PERMISSIONS(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "validation.users.aiPermissionsUpdated",
  });
}
