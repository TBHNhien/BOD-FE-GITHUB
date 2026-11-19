import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectDetail } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";
import { readJson } from "../_http";
import { mockDeleteProject, mockGetProject, mockUpdateProject } from "../_mock";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<ProjectDetail>({
      request,
      backendPath: BackendApiPaths.PROJECTS.DETAIL(id),
      method: "GET",
    });
  }
  return mockGetProject(id);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PROJECTS.DETAIL(id),
      method: "PUT",
      body: await readJson(request),
      conflictField: "code",
      successMessage: "Cập nhật thông tin dự án thành công!",
    });
  }
  return mockUpdateProject(id, request);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (getServerEnv().IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PROJECTS.DETAIL(id),
      method: "DELETE",
      successMessage: "Đã xoá dự án khỏi danh mục.",
    });
  }
  return mockDeleteProject(id);
}
