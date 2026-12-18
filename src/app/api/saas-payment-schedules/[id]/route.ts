import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DATA_ENTRY.SAAS_SCHEDULE(encodeURIComponent(id)),
    method: "DELETE",
  });
}
