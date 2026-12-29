import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { buildEmptyWorkflow } from "@/app/api/_mock-db/approval-workflow.mock";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { WorkflowCreatePayload } from "@/features/approval-workflows";

export async function GET() {
  const items = getMockDb().workflows;
  return NextResponse.json({ result: true, data: { items }, message: "OK", statusCode: 200 });
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Partial<WorkflowCreatePayload>;
  if (!body.customerName?.trim() || !body.title?.trim()) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "validation.settings.customerOrProposalNameIsMissing",
        statusCode: 400,
      },
      { status: 400 },
    );
  }
  const workflows = getMockDb().workflows;
  const id = workflows.reduce((max, w) => Math.max(max, w.id), 0) + 1;
  const created = buildEmptyWorkflow(
    id,
    { customerName: body.customerName.trim(), title: body.title.trim() },
    new Date().toISOString().slice(0, 10),
  );
  workflows.push(created);
  return NextResponse.json({ result: true, data: created, message: "OK", statusCode: 200 });
}
