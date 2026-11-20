import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { extractServerFieldErrors } from "./errors";

export interface ApplyServerFieldErrorsOptions<TValues extends FieldValues> {
  fieldMapping?: Record<string, Path<TValues>>;
  skipHighlightFields?: string[];
}

export interface ApplyServerFieldErrorsResult {
  appliedCount: number;
  unmappedMessages: string[];
  firstFieldPath: string | null;
}

const toCamelCaseSegment = (segment: string): string =>
  segment.length > 0 ? `${segment[0].toLowerCase()}${segment.slice(1)}` : segment;

const normalizeServerFieldPath = (rawField: string): string =>
  rawField
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .filter(Boolean)
    .map(toCamelCaseSegment)
    .join(".");

const isFieldRenderedInDom = (fieldPath: string): boolean => {
  if (typeof document === "undefined") return false;
  const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(fieldPath) : fieldPath;
  const element = document.querySelector<HTMLElement>(
    `[name="${escaped}"], [data-field="${escaped}"]`,
  );
  return Boolean(element && element.offsetParent !== null);
};

/**
 * Lỗi phần tử mảng (`industryIds.0`) mà phần tử không có ô riêng thì gắn lên field mảng cha
 * (`industryIds`) — nếu không, lỗi chỉ rơi vào toast mà không highlight được field nào.
 */
const resolveRenderedFieldPath = (fieldPath: string): string => {
  if (isFieldRenderedInDom(fieldPath)) return fieldPath;
  const parentPath = fieldPath.replace(/\.\d+$/, "");
  return parentPath !== fieldPath && isFieldRenderedInDom(parentPath) ? parentPath : fieldPath;
};

export const scrollToFieldInDom = (fieldPath: string): void => {
  if (typeof document === "undefined") return;
  const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(fieldPath) : fieldPath;
  const element = document.querySelector<HTMLElement>(
    `[name="${escaped}"], [data-field="${escaped}"]`,
  );
  if (!element) return;
  element.scrollIntoView({ behavior: "smooth", block: "center" });
  element.focus({ preventScroll: true });
};

export const applyServerFieldErrors = <TValues extends FieldValues>(
  form: UseFormReturn<TValues>,
  rawErrors: unknown,
  options?: ApplyServerFieldErrorsOptions<TValues>,
): ApplyServerFieldErrorsResult => {
  const items = extractServerFieldErrors(rawErrors);
  const skipSet = new Set(options?.skipHighlightFields ?? []);
  const unmappedMessages: string[] = [];
  let appliedCount = 0;
  let firstFieldPath: string | null = null;

  for (const item of items) {
    if (skipSet.has(item.field)) {
      unmappedMessages.push(item.message);
      continue;
    }

    const mapped =
      options?.fieldMapping?.[item.field] ??
      (resolveRenderedFieldPath(normalizeServerFieldPath(item.field)) as Path<TValues>);

    form.setError(mapped, { type: "server", message: item.message });

    if (isFieldRenderedInDom(mapped)) {
      appliedCount += 1;
      if (!firstFieldPath) {
        firstFieldPath = mapped;
      }
    } else {
      unmappedMessages.push(item.message);
    }
  }

  if (firstFieldPath) {
    scrollToFieldInDom(firstFieldPath);
  }

  return { appliedCount, unmappedMessages, firstFieldPath };
};
