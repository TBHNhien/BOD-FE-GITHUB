import { NextResponse } from "next/server";
import { SAAS_MOCK } from "@/features/saas";

export async function GET() {
  return NextResponse.json({
    result: true,
    data: SAAS_MOCK,
    message: "OK",
    statusCode: 200,
  });
}
