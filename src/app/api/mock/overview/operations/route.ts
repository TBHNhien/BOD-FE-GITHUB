import { NextResponse } from "next/server";
import { OPERATIONS_EXTRA_MOCK } from "@/app/api/_mock-db/overview/operations.mock";

export async function GET() {
  return NextResponse.json({
    result: true,
    data: OPERATIONS_EXTRA_MOCK,
    message: "OK",
    statusCode: 200,
  });
}
