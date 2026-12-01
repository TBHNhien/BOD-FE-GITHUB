import { NextResponse } from "next/server";
import { getPbProjectDetail } from "@/app/api/_mock-db/project-base.mock";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = getPbProjectDetail(id);
  if (!data) {
    return NextResponse.json(
      { result: false, data: null, message: "Not found", statusCode: 404 },
      { status: 404 },
    );
  }
  return NextResponse.json({ result: true, data, message: "OK", statusCode: 200 });
}
