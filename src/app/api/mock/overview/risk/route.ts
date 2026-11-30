import { NextResponse } from "next/server";
import { RISK_MOCK } from "@/app/api/_mock-db/overview/risk.mock";

export async function GET() {
  return NextResponse.json({ result: true, data: RISK_MOCK, message: "OK", statusCode: 200 });
}
