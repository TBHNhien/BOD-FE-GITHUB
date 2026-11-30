import { NextResponse } from "next/server";
import { CRM_BUNDLE } from "@/features/crm-demo";

export async function GET() {
  return NextResponse.json({
    result: true,
    data: CRM_BUNDLE,
    message: "OK",
    statusCode: 200,
  });
}
