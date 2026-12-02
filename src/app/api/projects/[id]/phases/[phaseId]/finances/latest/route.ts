import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectPhaseFinance } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string; phaseId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id, phaseId } = await context.params;
  return forwardBackendJson<ProjectPhaseFinance | null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASE_FINANCE_LATEST(id, phaseId),
    method: "GET",
  });
}
