import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { BodUpsertPayload } from "@/app/api/_mock-db/org-chart-bod.type";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Partial<BodUpsertPayload>;
  if (!body.fullName?.trim() || !body.position?.trim()) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "validation.settings.fullNameOrJobTitleIsMissing",
        statusCode: 400,
      },
      { status: 400 },
    );
  }
  const members = getMockDb().bodMembers;
  const id = members.reduce((max, m) => Math.max(max, m.id), 0) + 1;
  members.push({
    id,
    fullName: body.fullName.trim(),
    position: body.position.trim(),
    notes: body.notes ?? null,
  });
  return NextResponse.json({ result: true, data: null, message: "OK", statusCode: 200 });
}
