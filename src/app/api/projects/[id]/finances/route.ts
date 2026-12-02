import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectFinanceSnapshot } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { PaginatedData } from "@/shared/types/api.type";
import { toProjectPage, type BackendPage } from "../../_page";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<
    BackendPage<ProjectFinanceSnapshot>,
    PaginatedData<ProjectFinanceSnapshot>
  >({
    request,
    backendPath: `${BackendApiPaths.PROJECTS.FINANCES(id)}${request.nextUrl.search}`,
    method: "GET",
    transformData: toProjectPage,
  });
}
