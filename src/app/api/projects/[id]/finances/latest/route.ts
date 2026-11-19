import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectFinanceSnapshot } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { mockLatestFinance } from "@/app/api/projects/_mock";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectFinanceSnapshot | null>({
      request,
      backendPath: BackendApiPaths.PROJECTS.FINANCE_LATEST(id),
      method: "GET",
    });
  }
  return mockLatestFinance(id);
}
