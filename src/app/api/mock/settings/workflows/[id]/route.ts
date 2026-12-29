import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { WorkflowPatch } from "@/features/approval-workflows";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const notFound = () =>
  NextResponse.json(
    {
      result: false,
      data: null,
      message: "validation.settings.theWorkflowNoLongerExists",
      statusCode: 404,
    },
    { status: 404 },
  );

const ok = (data: unknown) =>
  NextResponse.json({ result: true, data, message: "OK", statusCode: 200 });

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const workflow = getMockDb().workflows.find((w) => w.id === Number(id));
  return workflow ? ok(workflow) : notFound();
}

/** Mỗi bước lưu riêng: ghi đè đúng phần được gửi (`proposal`, `documents`, `quotation`, …). */
export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const patch = (await request.json().catch(() => ({}))) as WorkflowPatch;
  const workflow = getMockDb().workflows.find((w) => w.id === Number(id));
  if (!workflow) return notFound();
  Object.assign(workflow, patch);
  return ok(null);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const db = getMockDb();
  if (!db.workflows.some((w) => w.id === Number(id))) return notFound();
  db.workflows = db.workflows.filter((w) => w.id !== Number(id));
  return ok(null);
}
