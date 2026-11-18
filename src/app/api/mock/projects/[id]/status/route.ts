import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { MockProjectRecord, ProjectStatus } from "@/app/api/_mock-db/types";
import { ROLE_COOKIE_NAME } from "@/shared/auth/auth.types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

interface UpdateStatusBody {
  status?: ProjectStatus;
  progress?: number;
}

const resolveNextProgress = (
  requestedProgress: number | undefined,
  nextStatus: ProjectStatus,
  currentProgress: number,
): number => {
  if (typeof requestedProgress === "number") {
    return Math.min(100, Math.max(0, requestedProgress));
  }
  if (nextStatus === "completed") {
    return 100;
  }
  return currentProgress;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        status: 403,
        title: "Forbidden",
        detail: "Bạn không có quyền cập nhật trạng thái dự án (Thiếu quyền Project.Update).",
      },
      { status: 403, headers: { "Content-Type": "application/problem+json" } },
    );
  }

  const { id } = await context.params;
  const db = getMockDb();
  const index = db.projects.findIndex((item) => item.id === id);

  if (index < 0) {
    return NextResponse.json(
      {
        status: 404,
        title: "Resource not found",
        detail: "Không tìm thấy dự án để cập nhật trạng thái.",
      },
      { status: 404, headers: { "Content-Type": "application/problem+json" } },
    );
  }

  const body = (await request.json()) as UpdateStatusBody;
  const existing = db.projects[index] as MockProjectRecord;
  const nextStatus = body.status ?? existing.status;
  const nextProgress = resolveNextProgress(body.progress, nextStatus, existing.progress);

  const updated: MockProjectRecord = {
    ...existing,
    status: nextStatus,
    progress: nextProgress,
    updatedAt: new Date().toISOString(),
  };

  db.projects[index] = updated;

  return NextResponse.json({
    result: true,
    statusCode: 200,
    message: "Cập nhật trạng thái dự án thành công!",
    data: updated,
  });
}
