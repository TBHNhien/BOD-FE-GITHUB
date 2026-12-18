import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ResourceRole } from "@/features/resource-roles";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ResourceRole>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ResourceRole>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictField: "code",
    conflictMessage: "Mã vai trò đã tồn tại (kể cả mã của vai trò đã xoá).",
    successMessage: "Đã cập nhật vai trò nhân sự.",
  });
}

/** 409 = vai trò đang gán cho dự án đang hoạt động. */
export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.RESOURCE_ROLES.DETAIL(id),
    method: "DELETE",
    conflictMessage:
      "Vai trò đang được gán cho dự án nên không thể xoá. Hãy chọn “Ngừng sử dụng” để ẩn khỏi dự án mới.",
    successMessage: "Đã xoá vai trò nhân sự.",
  });
}
