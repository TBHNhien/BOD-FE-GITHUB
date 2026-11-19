import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectListItem } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import type { PaginatedData } from "@/shared/types/api.type";
import { readJson } from "./_http";
import { mockCreateProject, mockListProjects } from "./_mock";
import { toProjectPage, type BackendPage } from "./_page";

export async function GET(request: NextRequest) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<BackendPage<ProjectListItem>, PaginatedData<ProjectListItem>>({
      request,
      backendPath: `${BackendApiPaths.PROJECTS.ROOT}${request.nextUrl.search}`,
      method: "GET",
      transformData: toProjectPage,
    });
  }
  return mockListProjects(request);
}

export async function POST(request: NextRequest) {
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PROJECTS.ROOT,
      method: "POST",
      body: await readJson(request),
      conflictField: "code",
      successMessage: "Khởi tạo dự án thành công!",
    });
  }
  return mockCreateProject(request);
}
