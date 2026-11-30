import { NextResponse } from "next/server";
import { STRATEGY_MOCK } from "@/app/api/_mock-db/overview/strategy.mock";

export async function GET() {
  return NextResponse.json({ result: true, data: STRATEGY_MOCK, message: "OK", statusCode: 200 });
}
