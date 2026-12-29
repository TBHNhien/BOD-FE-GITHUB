import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ResourceRole } from "@/features/resource-roles";
import { BackendApiPaths } from "@/shared/api/api-routes";

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  const q = sp.get("q")?.trim();
  if (q) forwarded.set("q", q);
  const isActive = sp.get("isActive");
  if (isActive === "true" || isActive === "false") forwarded.set("isActive", isActive);
  const query = forwarded.toString();
  return query ? `?${query}` : "";
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<ResourceRole[]>({
    request,
    backendPath: `${BackendApiPaths.RESOURCE_ROLES.ROOT}${buildQueryString(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<ResourceRole>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictField: "name",
    conflictMessage: "validation.resourceRoles.thisRoleAlreadyExistsIncludingDeletedOnes",
    successMessage: "validation.resourceRoles.hrRoleAdded",
  });
}
