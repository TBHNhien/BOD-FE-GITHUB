import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ResourceRole } from "@/features/resource-roles";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ResourceRole>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ResourceRole>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictField: "name",
    conflictMessage: "validation.resourceRoles.thisRoleAlreadyExistsIncludingDeletedOnes",
    successMessage: "validation.resourceRoles.hrRoleUpdated",
  });
}

/** 409 = vai trò đang gán cho dự án đang hoạt động. */
export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.DETAIL(id),
    method: "DELETE",
    conflictMessage: "validation.resourceRoles.thisRoleIsAssignedToProjectsAnd",
    successMessage: "validation.resourceRoles.hrRoleDeleted",
  });
}
