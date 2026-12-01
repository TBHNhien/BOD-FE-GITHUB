import { NextResponse } from "next/server";
import { PB_PORTFOLIO_MOCK } from "@/app/api/_mock-db/project-base.mock";

export async function GET() {
  return NextResponse.json({
    result: true,
    data: PB_PORTFOLIO_MOCK,
    message: "OK",
    statusCode: 200,
  });
}
