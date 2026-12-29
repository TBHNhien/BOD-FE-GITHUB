import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ProjectPhase } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectPhase[]>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASES(id),
    method: "GET",
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectPhase>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASES(id),
    method: "POST",
    body: await readJson(request),
    conflictField: "code",
    successMessage: "validation.projects.projectPhaseAdded",
  });
}
