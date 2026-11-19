import { NextResponse } from "next/server";

export const dashboardOk = <T>(data: T, message = "OK") =>
  NextResponse.json({ result: true, data, message, statusCode: 200 });
