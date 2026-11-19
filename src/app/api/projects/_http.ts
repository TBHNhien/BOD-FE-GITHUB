import { NextResponse } from "next/server";

export const projectOk = <T>(data: T, message = "OK") =>
  NextResponse.json({ result: true, data, message, statusCode: 200 });

export const projectFail = (
  statusCode: number,
  message: string,
  errors?: { field: string; message: string }[],
) =>
  NextResponse.json(
    { result: false, data: null, message, statusCode, errors },
    { status: statusCode },
  );

export const readJson = async (request: Request): Promise<unknown> => {
  try {
    return await request.json();
  } catch {
    return null;
  }
};
