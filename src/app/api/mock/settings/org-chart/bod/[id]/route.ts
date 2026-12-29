import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { BodUpsertPayload } from "@/app/api/_mock-db/org-chart-bod.type";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const notFound = () =>
  NextResponse.json(
    {
      result: false,
      data: null,
      message: "validation.settings.theMemberNoLongerExists",
      statusCode: 404,
    },
    { status: 404 },
  );

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as Partial<BodUpsertPayload>;
  const member = getMockDb().bodMembers.find((m) => m.id === Number(id));
  if (!member) return notFound();
  if (body.fullName?.trim()) member.fullName = body.fullName.trim();
  if (body.position?.trim()) member.position = body.position.trim();
  member.notes = body.notes ?? null;
  return NextResponse.json({ result: true, data: null, message: "OK", statusCode: 200 });
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const db = getMockDb();
  const exists = db.bodMembers.some((m) => m.id === Number(id));
  if (!exists) return notFound();
  db.bodMembers = db.bodMembers.filter((m) => m.id !== Number(id));
  return NextResponse.json({ result: true, data: null, message: "OK", statusCode: 200 });
}
