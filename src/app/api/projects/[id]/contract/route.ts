import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ProjectContract } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectContract | null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.CONTRACT(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectContract>({
    request,
    backendPath: BackendApiPaths.PROJECTS.CONTRACT(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "validation.projects.projectContractSaved",
  });
}
