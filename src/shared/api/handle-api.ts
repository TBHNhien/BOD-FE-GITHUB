import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { toast } from "@/shared/components/feedback/toast";
import type { ApiResponse, RequestOptions } from "@/shared/types/api.type";
import { ApiResultError, extractServerFieldErrors } from "./errors";
import { httpClient } from "./http-client";
import { applyServerFieldErrors } from "./server-field-errors";

export type HttpMethod = "get" | "post" | "put" | "patch" | "delete";

const buildQueryString = (params: Record<string, unknown>): string => {
  const search = new URLSearchParams();
  for (const [key, val] of Object.entries(params)) {
    if (val === undefined || val === null || val === "") continue;
    search.set(key, String(val));
  }
  const serialized = search.toString();
  return serialized ? `?${serialized}` : "";
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isApiResponseShape = <T>(value: unknown): value is ApiResponse<T> =>
  isRecord(value) && typeof value.result === "boolean" && typeof value.message === "string";

interface ProblemDetailsPayload {
  status?: number;
  title?: string;
  detail?: string;
  Message?: string;
  errors?: unknown;
  errorCode?: string;
  traceId?: string;
}

const isProblemDetailsShape = (value: unknown): value is ProblemDetailsPayload =>
  isRecord(value) &&
  !("result" in value) &&
  (typeof value.title === "string" ||
    typeof value.detail === "string" ||
    typeof value.Message === "string" ||
    typeof value.status === "number");

export const callApi = async <T>(
  url: string,
  payload?: unknown,
  method: HttpMethod = "get",
  options?: RequestOptions,
): Promise<ApiResponse<T>> => {
  const finalUrl =
    method === "get" && isRecord(payload) ? `${url}${buildQueryString(payload)}` : url;

  const isFormData = payload instanceof FormData;
  const hasBody = method !== "get" && payload !== undefined;

  const response = await httpClient(finalUrl, {
    method,
    json: hasBody && !isFormData ? payload : undefined,
    body: hasBody && isFormData ? payload : undefined,
    signal: options?.signal,
    headers: options?.headers,
    // Only set when given: an explicit `undefined` would replace the client's 30s default.
    ...(options?.timeout ? { timeout: options.timeout } : {}),
  });

  let parsed: unknown = null;
  try {
    parsed = await response.json();
  } catch {
    parsed = null;
  }

  if (isApiResponseShape<T>(parsed)) {
    if (response.status === 403 && method !== "get") {
      toast.error(parsed.message || "Bạn không có quyền thực hiện thao tác này.");
    }
    return parsed;
  }

  if (!response.ok && isProblemDetailsShape(parsed)) {
    const statusCode = parsed.status ?? response.status;
    const problemMessage =
      parsed.detail || parsed.Message || parsed.title || `Lỗi máy chủ (${statusCode})`;
    const normalizedProblem: ApiResponse<T> = {
      result: false,
      data: null as T,
      message: problemMessage,
      errors: parsed.errors,
      statusCode,
      errorCode: statusCode === 403 ? "FORBIDDEN" : parsed.errorCode,
      traceId: typeof parsed.traceId === "string" ? parsed.traceId : undefined,
    };

    if (statusCode === 403 && method !== "get") {
      toast.error(normalizedProblem.message);
    }

    return normalizedProblem;
  }

  const fallbackResponse: ApiResponse<T> = {
    result: response.ok,
    data: parsed as T,
    message: response.ok ? "Thành công" : `Lỗi máy chủ (${response.status})`,
    statusCode: response.status,
  };

  if (response.status === 403 && method !== "get") {
    toast.error(fallbackResponse.message);
  }

  return fallbackResponse;
};

export const callRaw = async <T>(
  url: string,
  payload?: unknown,
  method: HttpMethod = "get",
  options?: RequestOptions,
): Promise<T> => {
  const finalUrl =
    method === "get" && isRecord(payload) ? `${url}${buildQueryString(payload)}` : url;

  const response = await httpClient(finalUrl, {
    method,
    json: method !== "get" && payload !== undefined ? payload : undefined,
    signal: options?.signal,
    headers: options?.headers,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return (await response.json()) as T;
};

export const callBlob = async (url: string, options?: RequestOptions): Promise<Blob> => {
  const response = await httpClient(url, {
    method: "get",
    signal: options?.signal,
    headers: {
      Accept: "*/*",
      "x-bod-blob": "1",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    let message = `Lỗi máy chủ (${response.status})`;
    try {
      const parsed: unknown = await response.json();
      if (isApiResponseShape(parsed) && parsed.message) {
        message = parsed.message;
      }
    } catch {}
    throw new Error(message);
  }

  const rawBlob = await response.blob();
  const realMime = response.headers.get("x-bod-mime");
  return realMime ? new Blob([rawBlob], { type: realMime }) : rawBlob;
};

export const unwrapApiResult = <T>(response: ApiResponse<T>): T => {
  if (!response.result) {
    throw new ApiResultError(response.message, response);
  }
  return response.data;
};

export interface HandleApiResponseOptions<TValues extends FieldValues> {
  form?: UseFormReturn<TValues>;
  successMessage?: string;
  successDescription?: string;
  showSuccess?: boolean;
  showError?: boolean;
  fieldMapping?: Record<string, Path<TValues>>;
  skipHighlightFields?: string[];
}

export const handleApiResponse = <T, TValues extends FieldValues = FieldValues>(
  response: ApiResponse<T>,
  options?: HandleApiResponseOptions<TValues>,
): boolean => {
  const showSuccess = options?.showSuccess ?? true;
  const showError = options?.showError ?? true;

  if (response.result) {
    if (showSuccess) {
      toast.success(options?.successMessage ?? response.message, options?.successDescription);
    }
    return true;
  }

  if (!showError) {
    return false;
  }

  if (options?.form) {
    const { appliedCount, unmappedMessages } = applyServerFieldErrors(
      options.form,
      response.errors,
      {
        fieldMapping: options.fieldMapping,
        skipHighlightFields: options.skipHighlightFields,
      },
    );

    if (unmappedMessages.length > 0) {
      toast.error(unmappedMessages[0]);
    } else if (appliedCount > 0) {
      toast.error(response.message || "Vui lòng kiểm tra lại thông tin trên biểu mẫu.");
    } else {
      toast.error(response.message);
    }
    return false;
  }

  const fieldErrors = extractServerFieldErrors(response.errors);
  if (fieldErrors.length > 0) {
    toast.error(fieldErrors.map((e) => e.message).join(" • "));
  } else {
    toast.error(response.message);
  }

  return false;
};
