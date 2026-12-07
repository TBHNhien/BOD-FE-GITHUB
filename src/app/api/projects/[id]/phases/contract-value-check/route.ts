import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { PhaseContractValueCheck } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<PhaseContractValueCheck>({
    request,
    backendPath: BackendApiPaths.PROJECTS.PHASE_CONTRACT_VALUE_CHECK(id),
    method: "POST",
    body: await readJson(request),
  });
}
