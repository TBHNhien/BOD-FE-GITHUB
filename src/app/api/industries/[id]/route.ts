import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { IndustryRecord } from "@/features/industries";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<IndustryRecord>({
    request,
    backendPath: BackendApiPaths.INDUSTRIES.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.INDUSTRIES.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictField: "name",
    conflictMessage: "validation.industries.thisIndustryAlreadyExistsIncludingDeletedOnes",
    successMessage: "validation.industries.industryUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.INDUSTRIES.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.industries.industryRemovedFromTheCatalogue",
  });
}
