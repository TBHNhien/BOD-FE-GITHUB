import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";

interface MarkReadBody {
  id?: string;
  all?: boolean;
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as MarkReadBody;
  const db = getMockDb();

  if (body.all) {
    db.notifications = db.notifications.map((item) => ({ ...item, isRead: true }));
  } else if (body.id) {
    db.notifications = db.notifications.map((item) =>
      item.id === body.id ? { ...item, isRead: true } : item,
    );
  }

  const unreadCount = db.notifications.filter((item) => !item.isRead).length;

  return NextResponse.json({
    result: true,
    data: {
      items: db.notifications,
      unreadCount,
    },
    message: "OK",
    statusCode: 200,
  });
}
