import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { PartnerDetail } from "@/features/partners";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<PartnerDetail>({
    request,
    backendPath: BackendApiPaths.PARTNERS.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PARTNERS.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictField: "code",
    successMessage: "Cập nhật đối tác thành công!",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PARTNERS.DETAIL(id),
    method: "DELETE",
    successMessage: "Đã xoá đối tác khỏi danh mục.",
  });
}
