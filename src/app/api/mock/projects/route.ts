import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROLE_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getMockDb } from "../../_mock-db/store";
import type { MockProjectRecord, ProjectStatus } from "../../_mock-db/types";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const status = sp.get("status") ?? "";
  const businessUnit = sp.get("businessUnit") ?? "";
  const domain = sp.get("domain") ?? "";
  const minValue = Number(sp.get("minValue") ?? "0");
  const from = sp.get("from") ?? "";
  const to = sp.get("to") ?? "";
  const page = Math.max(1, Number(sp.get("page") ?? "1") || 1);
  const pageSize = Math.max(1, Math.min(100, Number(sp.get("pageSize") ?? "10") || 10));

  const db = getMockDb();
  const filtered = db.projects.filter((item) => {
    if (
      q &&
      !item.name.toLowerCase().includes(q) &&
      !item.code.toLowerCase().includes(q) &&
      !item.pmName.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (status && item.status !== status) return false;
    if (businessUnit && item.businessUnit !== businessUnit) return false;
    if (domain && item.domain !== domain) return false;
    if (minValue > 0 && item.contractValue < minValue) return false;
    if (from && item.startDate < from) return false;
    if (to && item.startDate > to) return false;
    return true;
  });

  const total = filtered.length;
  const startIndex = (page - 1) * pageSize;
  const items = filtered.slice(startIndex, startIndex + pageSize);

  return NextResponse.json({
    result: true,
    data: {
      items,
      page,
      pageSize,
      total,
    },
    message: "OK",
    statusCode: 200,
  });
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Bạn không có quyền khởi tạo dự án mới (Thiếu quyền Project.Create).",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  const body = (await request.json()) as Partial<MockProjectRecord>;
  const normalizedCode = (body.code ?? "").trim().toUpperCase();
  const db = getMockDb();

  if (db.projects.some((p) => p.code.toUpperCase() === normalizedCode)) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Dữ liệu biểu mẫu chưa hợp lệ.",
        statusCode: 422,
        errors: [
          {
            field: "code",
            message: `Mã dự án "${normalizedCode}" đã tồn tại trên hệ thống.`,
          },
        ],
      },
      { status: 422 },
    );
  }

  const created: MockProjectRecord = {
    id: `prj-${Date.now()}`,
    code: normalizedCode,
    name: (body.name ?? "").trim(),
    businessUnit: body.businessUnit ?? "Product Lab",
    domain: body.domain ?? "Đa ngành B2B",
    pmName: (body.pmName ?? "").trim(),
    architecture: body.architecture ?? "modular_monolith",
    techStack: body.techStack ?? "Next.js, TanStack, shadcn/ui, MebiOS",
    objective: body.objective ?? "",
    usage: body.usage ?? "",
    headcount: Number(body.headcount ?? 1),
    manMonths: Number(body.manMonths ?? 12),
    contractValue: Number(body.contractValue ?? 1),
    costBudget: Number(body.costBudget ?? 0.6),
    actualCost: Number(body.actualCost ?? 0),
    progress: Number(body.progress ?? 0),
    status: (body.status as ProjectStatus | undefined) ?? "on_track",
    startDate: body.startDate ?? "2026-07-01",
    endDate: body.endDate ?? "2026-12-31",
    reusableAssets: body.reusableAssets ?? [],
    lessonsLearned: body.lessonsLearned ?? "",
    updatedAt: new Date().toISOString().slice(0, 10),
  };

  db.projects.unshift(created);

  return NextResponse.json(
    {
      result: true,
      data: created,
      message: "Khởi tạo dự án thành công!",
      statusCode: 201,
    },
    { status: 201 },
  );
}
