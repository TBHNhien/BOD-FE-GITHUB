import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROLE_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { MockProjectRecord } from "@/app/api/_mock-db/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const db = getMockDb();
  const project = db.projects.find((item) => item.id === id);

  if (!project) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Không tìm thấy dự án yêu cầu.",
        statusCode: 404,
      },
      { status: 404 },
    );
  }

  return NextResponse.json({
    result: true,
    data: project,
    message: "OK",
    statusCode: 200,
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Bạn không có quyền cập nhật dự án (Thiếu quyền Project.Update).",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  const { id } = await context.params;
  const db = getMockDb();
  const index = db.projects.findIndex((item) => item.id === id);

  if (index < 0) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Không tìm thấy dự án để cập nhật.",
        statusCode: 404,
      },
      { status: 404 },
    );
  }

  const body = (await request.json()) as Partial<MockProjectRecord>;
  const existing = db.projects[index] as MockProjectRecord;
  const normalizedCode = (body.code ?? existing.code).trim().toUpperCase();

  if (db.projects.some((p) => p.id !== id && p.code.toUpperCase() === normalizedCode)) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Dữ liệu biểu mẫu chưa hợp lệ.",
        statusCode: 422,
        errors: [
          {
            field: "code",
            message: `Mã dự án "${normalizedCode}" đã được sử dụng ở dự án khác.`,
          },
        ],
      },
      { status: 422 },
    );
  }

  const updated: MockProjectRecord = {
    ...existing,
    ...body,
    id: existing.id,
    code: normalizedCode,
    contractValue: Number(body.contractValue ?? existing.contractValue),
    costBudget: Number(body.costBudget ?? existing.costBudget),
    manMonths: Number(body.manMonths ?? existing.manMonths),
    headcount: Number(body.headcount ?? existing.headcount),
    actualCost: Number(body.actualCost ?? existing.actualCost),
    progress: Number(body.progress ?? existing.progress),
    updatedAt: new Date().toISOString().slice(0, 10),
  };

  db.projects[index] = updated;

  return NextResponse.json({
    result: true,
    data: updated,
    message: "Cập nhật dự án thành công!",
    statusCode: 200,
  });
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Bạn không có quyền xoá dự án (Thiếu quyền Project.Delete).",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  const { id } = await context.params;
  const db = getMockDb();
  const index = db.projects.findIndex((item) => item.id === id);

  if (index < 0) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Dự án không tồn tại hoặc đã bị xoá.",
        statusCode: 404,
      },
      { status: 404 },
    );
  }

  db.projects.splice(index, 1);

  return NextResponse.json({
    result: true,
    data: { id },
    message: "Đã xoá dự án khỏi danh mục.",
    statusCode: 200,
  });
}
