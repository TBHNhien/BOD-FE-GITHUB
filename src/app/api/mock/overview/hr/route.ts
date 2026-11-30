import { NextResponse } from "next/server";
import { HR_MOCK } from "@/app/api/_mock-db/overview/hr.mock";

export async function GET() {
  return NextResponse.json({ result: true, data: HR_MOCK, message: "OK", statusCode: 200 });
}
