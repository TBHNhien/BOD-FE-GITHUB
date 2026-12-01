import { NextResponse } from "next/server";
import { HRM_DEPARTMENTS_MOCK } from "@/app/api/_mock-db/org-chart.mock";
import { getMockDb } from "@/app/api/_mock-db/store";

export async function GET() {
  const data = { board: getMockDb().bodMembers, departments: HRM_DEPARTMENTS_MOCK };
  return NextResponse.json({ result: true, data, message: "OK", statusCode: 200 });
}
