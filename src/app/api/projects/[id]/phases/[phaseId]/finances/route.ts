import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { toProjectPage, type BackendPage } from "@/app/api/projects/_page";
import type { ProjectPhaseFinance } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { PaginatedData } from "@/shared/types/api.type";

interface RouteContext {
  params: Promise<{ id: string; phaseId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id, phaseId } = await context.params;
  return forwardBackendJson<BackendPage<ProjectPhaseFinance>, PaginatedData<ProjectPhaseFinance>>({
    request,
    backendPath: `${BackendApiPaths.PROJECTS.PHASE_FINANCES(id, phaseId)}${request.nextUrl.search}`,
    method: "GET",
    transformData: toProjectPage,
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id, phaseId } = await context.params;
  return forwardBackendJson<ProjectPhaseFinance>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASE_FINANCES(id, phaseId),
    method: "POST",
    body: await readJson(request),
    successMessage: "validation.projects.phaseFinancialSnapshotRecorded",
  });
}
