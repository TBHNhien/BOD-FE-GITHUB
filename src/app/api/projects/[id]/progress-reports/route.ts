import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectProgressReport } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import type { PaginatedData } from "@/shared/types/api.type";
import { readJson } from "../../_http";
import { mockCreateProgress, mockListProgress } from "../../_mock";
import { toProjectPage, type BackendPage } from "../../_page";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<
      BackendPage<ProjectProgressReport>,
      PaginatedData<ProjectProgressReport>
    >({
      request,
      backendPath: `${BackendApiPaths.PROJECTS.PROGRESS_REPORTS(id)}${request.nextUrl.search}`,
      method: "GET",
      transformData: toProjectPage,
    });
  }
  return mockListProgress(id, request);
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectProgressReport>({
      request,
      backendPath: BackendApiPaths.PROJECTS.PROGRESS_REPORTS(id),
      method: "POST",
      body: await readJson(request),
      successMessage: "Đã ghi nhận báo cáo tiến độ.",
    });
  }
  return mockCreateProgress(id, request);
}
