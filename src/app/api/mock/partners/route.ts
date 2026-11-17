import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "../../_mock-db/store";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  const db = getMockDb();

  const items = db.partners.filter((item) => {
    if (
      q &&
      !item.name.toLowerCase().includes(q) &&
      !item.industry.toLowerCase().includes(q) &&
      !item.tier.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  return NextResponse.json({
    result: true,
    data: items,
    message: "OK",
    statusCode: 200,
  });
}
