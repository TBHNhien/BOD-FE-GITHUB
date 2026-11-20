import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProjectDetail } from "@/features/projects";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { readJson } from "@/app/api/_bff/read-json";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProjectDetail>({
    request,
    backendPath: BackendApiPaths.PROJECTS.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictField: "code",
    successMessage: "Cập nhật thông tin dự án thành công!",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PROJECTS.DETAIL(id),
    method: "DELETE",
    successMessage: "Đã xoá dự án khỏi danh mục.",
  });
}
