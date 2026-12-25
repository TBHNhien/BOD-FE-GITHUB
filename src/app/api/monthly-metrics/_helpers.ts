import { NextResponse } from "next/server";

export interface MockFieldError {
  field: string;
  message: string;
}

/** Khớp `MaxMoney` của BE MonthlyMetricCatalog. */
export const MAX_MONEY = 999_999_999_999_999.99;

export const MOCK_ACTOR = "Quản trị viên (Local)";

export const okResponse = <T>(data: T, message = "OK") =>
  NextResponse.json({ result: true, data, message, statusCode: 200 });

export const validationErrorResponse = (
  errors: MockFieldError[],
  message = "Dữ liệu chưa hợp lệ. Vui lòng kiểm tra lại.",
) =>
  NextResponse.json(
    { result: false, data: null, message, errors, statusCode: 422 },
    { status: 422 },
  );

export const notFoundResponse = (message = "Không tìm thấy bản ghi.") =>
  NextResponse.json({ result: false, data: null, message, statusCode: 404 }, { status: 404 });

export const badMonthResponse = () =>
  validationErrorResponse([{ field: "month", message: "Định dạng tháng phải là YYYY-MM." }]);

export const normalizeNullableNonNegative = (
  value: unknown,
  field: string,
  errors: MockFieldError[],
): number | null => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    errors.push({ field, message: "Giá trị phải là số lớn hơn hoặc bằng 0." });
    return null;
  }
  return value;
};

export const normalizeNullableNumber = (
  value: unknown,
  field: string,
  min: number,
  max: number,
  errors: MockFieldError[],
): number | null => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max) {
    errors.push({ field, message: `Giá trị phải nằm trong khoảng ${min} đến ${max}.` });
    return null;
  }
  return value;
};
