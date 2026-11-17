import type { ApiResponse, ServerFieldError } from "@/shared/types/api.type";

export class ApiResultError<T = unknown> extends Error {
  readonly statusCode: number;
  readonly errorCode?: string;
  readonly errors?: unknown;
  readonly response: ApiResponse<T>;

  constructor(message: string, response: ApiResponse<T>) {
    super(message);
    this.name = "ApiResultError";
    this.statusCode = response.statusCode;
    this.errorCode = response.errorCode;
    this.errors = response.errors;
    this.response = response;
  }
}

interface StatusBearingError {
  statusCode?: number;
  errorCode?: string;
}

const isStatusBearingError = (value: unknown): value is StatusBearingError =>
  typeof value === "object" && value !== null && ("statusCode" in value || "errorCode" in value);

export const isForbiddenError = (error: unknown): boolean => {
  if (error instanceof ApiResultError) {
    return error.statusCode === 403 || error.errorCode === "FORBIDDEN";
  }
  if (isStatusBearingError(error)) {
    return error.statusCode === 403 || error.errorCode === "FORBIDDEN";
  }
  return false;
};

const isServerFieldErrorItem = (item: unknown): item is ServerFieldError =>
  typeof item === "object" &&
  item !== null &&
  "field" in item &&
  "message" in item &&
  typeof (item as Record<string, unknown>).field === "string" &&
  typeof (item as Record<string, unknown>).message === "string";

export const extractServerFieldErrors = (errors: unknown): ServerFieldError[] => {
  if (!Array.isArray(errors)) return [];
  return errors.filter(isServerFieldErrorItem);
};
