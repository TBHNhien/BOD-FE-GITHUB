"use client";

import { startTransition, useActionState, useCallback } from "react";
import type { FieldErrors, FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleApiResponse } from "@/shared/api/handle-api";
import { scrollToFieldInDom } from "@/shared/api/server-field-errors";
import { toast } from "@/shared/components/feedback/toast";
import type { ApiResponse } from "@/shared/types/api.type";

interface FormActionState {
  ok: boolean;
  timestamp: number;
}

export interface UseFormActionOptions<TValues extends FieldValues, TResult = unknown> {
  form: UseFormReturn<TValues>;
  action: (values: TValues) => Promise<ApiResponse<TResult>>;
  successMessage?: string;
  successDescription?: string;
  fieldMapping?: Record<string, Path<TValues>>;
  skipHighlightFields?: string[];
  onSuccess?: (data: TResult) => void;
}

const findFirstErrorFieldPath = (errors: FieldErrors, prefix = ""): string | null => {
  for (const [key, val] of Object.entries(errors)) {
    if (!val) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof val === "object" && "message" in val && typeof val.message === "string") {
      return path;
    }
    if (typeof val === "object") {
      const nested = findFirstErrorFieldPath(val as FieldErrors, path);
      if (nested) return nested;
    }
  }
  return null;
};

export const useFormAction = <TValues extends FieldValues, TResult = unknown>({
  form,
  action,
  successMessage,
  successDescription,
  fieldMapping,
  skipHighlightFields,
  onSuccess,
}: UseFormActionOptions<TValues, TResult>) => {
  const [, dispatchAction, isPending] = useActionState<FormActionState, TValues>(
    async (_prev, values) => {
      try {
        const res = await action(values);
        const ok = handleApiResponse(res, {
          form,
          successMessage,
          successDescription,
          fieldMapping,
          skipHighlightFields,
        });
        if (ok) {
          onSuccess?.(res.data);
        }
        return { ok, timestamp: Date.now() };
      } catch (err) {
        const message = err instanceof Error ? err.message : "Đã xảy ra lỗi khi gửi biểu mẫu.";
        toast.error(message);
        return { ok: false, timestamp: Date.now() };
      }
    },
    { ok: false, timestamp: 0 },
  );

  const onInvalid = useCallback((errors: FieldErrors<TValues>) => {
    const firstPath = findFirstErrorFieldPath(errors);
    if (firstPath) {
      scrollToFieldInDom(firstPath);
    }
    toast.error("Vui lòng kiểm tra lại các trường thông tin chưa hợp lệ.");
  }, []);

  const submitForm = useCallback(() => {
    void form.handleSubmit((values) => {
      startTransition(() => {
        dispatchAction(values);
      });
    }, onInvalid)();
  }, [dispatchAction, form, onInvalid]);

  return {
    submitForm,
    isPending,
  };
};
