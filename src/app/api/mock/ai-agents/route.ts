import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "../../_mock-db/store";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  const protocol = request.nextUrl.searchParams.get("protocol") ?? "";
  const db = getMockDb();

  const items = db.aiAgents.filter((item) => {
    if (
      q &&
      !item.name.toLowerCase().includes(q) &&
      !item.code.toLowerCase().includes(q) &&
      !item.organizationUnit.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (protocol && item.protocol !== protocol) return false;
    return true;
  });

  return NextResponse.json({
    result: true,
    data: items,
    message: "OK",
    statusCode: 200,
  });
}
