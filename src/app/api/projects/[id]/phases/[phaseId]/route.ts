import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ProjectPhase } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string; phaseId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id, phaseId } = await context.params;
  return forwardBackendJson<ProjectPhase>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASE(id, phaseId),
    method: "GET",
  });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id, phaseId } = await context.params;
  return forwardBackendJson<ProjectPhase>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASE(id, phaseId),
    method: "PATCH",
    body: await readJson(request),
    conflictField: "code",
    successMessage: "validation.projects.projectPhaseUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id, phaseId } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASE(id, phaseId),
    method: "DELETE",
    successMessage: "validation.projects.projectPhaseDeleted",
  });
}
