import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectFinanceSnapshot } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import type { PaginatedData } from "@/shared/types/api.type";
import { readJson } from "../../_http";
import { mockCreateFinance, mockListFinances } from "../../_mock";
import { toProjectPage, type BackendPage } from "../../_page";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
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
  return mockListFinances(id, request);
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectFinanceSnapshot>({
      request,
      backendPath: BackendApiPaths.PROJECTS.FINANCES(id),
      method: "POST",
      body: await readJson(request),
      successMessage: "Đã ghi nhận bản chụp tài chính.",
    });
  }
  return mockCreateFinance(id, request);
}
