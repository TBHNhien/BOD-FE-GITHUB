import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "../../_mock-db/store";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  const layer = request.nextUrl.searchParams.get("layer") ?? "";
  const db = getMockDb();

  const items = db.products.filter((item) => {
    if (
      q &&
      !item.name.toLowerCase().includes(q) &&
      !item.category.toLowerCase().includes(q) &&
      !item.code.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (layer && item.layer !== layer) return false;
    return true;
  });

  return NextResponse.json({
    result: true,
    data: items,
    message: "OK",
    statusCode: 200,
  });
}
