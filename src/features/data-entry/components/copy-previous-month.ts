import type { FieldValues, Path, PathValue, UseFormReturn } from "react-hook-form";
import { toast, type ConfirmDestructiveOptions } from "@/shared/components";

interface CopyPreviousOptions<TValues extends FieldValues> {
  form: UseFormReturn<TValues>;
  prevValues: Partial<Record<Path<TValues>, string>> | null;
  prevMonthLabel: string;
  confirmDestructive: (opts: ConfirmDestructiveOptions) => void;
  messages: {
    empty: string;
    confirmTitle: string;
    confirmDescription: string;
    confirmOverwrite: string;
    cancel: string;
    filledEmptyOnly: (count: number) => string;
    copiedAll: string;
  };
}

/**
 * Sao chép số liệu từ tháng trước vào form hiện tại:
 * - Nếu không đè ô nào đang có số: điền ngay vào các ô trống.
 * - Nếu sẽ ghi đè ô đang có số khác: hỏi xác nhận qua `useConfirm`.
 */
export const applyPreviousMonthValues = <TValues extends FieldValues>({
  form,
  prevValues,
  confirmDestructive,
  messages,
}: CopyPreviousOptions<TValues>): void => {
  if (!prevValues) {
    toast.error(messages.empty);
    return;
  }

  const entries = (Object.entries(prevValues) as [Path<TValues>, string | undefined][]).filter(
    ([, val]) => typeof val === "string" && val.trim() !== "",
  );

  if (entries.length === 0) {
    toast.error(messages.empty);
    return;
  }

  const currentValues = form.getValues();
  const emptyTargets: [Path<TValues>, string][] = [];
  const conflicts: [Path<TValues>, string][] = [];

  for (const [key, prevVal] of entries) {
    const curVal = String(currentValues[key] ?? "").trim();
    if (curVal === "") {
      emptyTargets.push([key, prevVal!]);
    } else if (curVal !== prevVal) {
      conflicts.push([key, prevVal!]);
    }
  }

  if (conflicts.length === 0) {
    if (emptyTargets.length === 0) {
      toast.success(messages.copiedAll);
      return;
    }
    for (const [key, val] of emptyTargets) {
      form.setValue(key, val as PathValue<TValues, typeof key>, { shouldDirty: true });
    }
    toast.success(messages.filledEmptyOnly(emptyTargets.length));
    return;
  }

  confirmDestructive({
    title: messages.confirmTitle,
    description: messages.confirmDescription,
    confirmText: messages.confirmOverwrite,
    cancelText: messages.cancel,
    onConfirm: () => {
      for (const [key, val] of entries) {
        form.setValue(key, val! as PathValue<TValues, typeof key>, { shouldDirty: true });
      }
      toast.success(messages.copiedAll);
    },
  });
};
