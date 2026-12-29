import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { OrgUnitItem } from "@/features/org-chart";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<OrgUnitItem>({
    request,
    backendPath: BackendApiPaths.ORG_CHART.UNIT_DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.ORG_CHART.UNIT_DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "validation.orgChart.organisationUnitUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.ORG_CHART.UNIT_DETAIL(id),
    method: "DELETE",
    conflictMessage: "validation.orgChart.cannotDeleteAUnitThatHasSub",
    successMessage: "validation.orgChart.organisationUnitDeleted",
  });
}
