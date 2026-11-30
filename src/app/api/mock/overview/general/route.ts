import { NextResponse } from "next/server";
import { GENERAL_MOCK } from "@/app/api/_mock-db/overview/general.mock";

export async function GET() {
  return NextResponse.json({ result: true, data: GENERAL_MOCK, message: "OK", statusCode: 200 });
}
