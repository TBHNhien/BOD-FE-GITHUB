import { NextResponse } from "next/server";
import { getMockDb } from "../../_mock-db/store";

export async function GET() {
  const db = getMockDb();
  const items = db.notifications;
  const unreadCount = items.filter((item) => !item.isRead).length;

  return NextResponse.json({
    result: true,
    data: {
      items,
      unreadCount,
    },
    message: "OK",
    statusCode: 200,
  });
}
