import { NextResponse } from "next/server";
import { EXECUTIVE_EXTRA_MOCK } from "@/app/api/_mock-db/overview/executive.mock";

export async function GET() {
  return NextResponse.json({
    result: true,
    data: EXECUTIVE_EXTRA_MOCK,
    message: "OK",
    statusCode: 200,
  });
}
