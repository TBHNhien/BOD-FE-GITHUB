"use client";

import { useLayoutEffect, useRef, useState, type ClipboardEvent, type ComponentProps } from "react";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared/utils/cn";
import {
  caretAfterSignificant,
  countSignificantBefore,
  finalizeNumericText,
  formatNumericText,
  normalizeTypedNumber,
  parsePastedNumber,
  type NumericTextOptions,
} from "@/shared/utils/numeric-text";

export interface NumericInputProps
  extends
    NumericTextOptions,
    Omit<ComponentProps<"input">, "value" | "onChange" | "type" | "inputMode" | "ref"> {
  /** Giá trị chuẩn dạng chuỗi (`1234567.5`), rỗng là `""`. */
  value: string;
  onValueChange: (canonical: string) => void;
  /** Đơn vị hiển thị cố định ở cuối ô (VD: `đ`, `USD`, `%`). */
  unit?: string;
  /** Ref dạng callback (VD: `field.ref` của React Hook Form). */
  inputRef?: (node: HTMLInputElement | null) => void;
}

/**
 * Ô nhập số định dạng vi-VN khi gõ: tự phân tách hàng nghìn, bỏ số 0 đầu, giữ vị trí con trỏ,
 * phím `.` (kể cả bàn phím số) được hiểu là dấu thập phân `,`, dán từ Excel/email được chuẩn hoá.
 */
export const NumericInput = ({
  value,
  onValueChange,
  unit,
  allowNegative,
  maxFractionDigits,
  maxIntegerDigits,
  grouping,
  inputRef,
  className,
  onBlur,
  ...rest
}: NumericInputProps) => {
  const options: NumericTextOptions = {
    allowNegative,
    maxFractionDigits,
    maxIntegerDigits,
    grouping,
  };
  const localRef = useRef<HTMLInputElement | null>(null);
  const pendingCaret = useRef<number | null>(null);
  const [, forceRender] = useState(0);
  const display = formatNumericText(value, options);

  useLayoutEffect(() => {
    const input = localRef.current;
    if (pendingCaret.current === null || !input || document.activeElement !== input) return;
    const position = caretAfterSignificant(input.value, pendingCaret.current);
    input.setSelectionRange(position, position);
    pendingCaret.current = null;
  });

  const commit = (nextCanonical: string, significantBeforeCaret: number) => {
    pendingCaret.current = significantBeforeCaret;
    if (nextCanonical === value) {
      forceRender((n) => n + 1);
      return;
    }
    onValueChange(nextCanonical);
  };

  const setRefs = (node: HTMLInputElement | null) => {
    localRef.current = node;
    inputRef?.(node);
  };

  return (
    <div className="relative">
      <Input
        {...rest}
        ref={setRefs}
        type="text"
        inputMode={(maxFractionDigits ?? 0) > 0 ? "decimal" : "numeric"}
        autoComplete="off"
        value={display}
        onChange={(event) => {
          const input = event.target;
          const caret = input.selectionStart ?? input.value.length;
          let text = input.value;
          // Phím "." vừa gõ (máy tính, bàn phím số, điện thoại) → dấu thập phân ",".
          const typedDot =
            text.length === display.length + 1 && text[caret - 1] === "." && !display.includes(",");
          if (typedDot && (maxFractionDigits ?? 0) > 0) {
            text = `${text.slice(0, caret - 1)},${text.slice(caret)}`;
          }
          commit(normalizeTypedNumber(text, options), countSignificantBefore(text, caret));
        }}
        onPaste={(event: ClipboardEvent<HTMLInputElement>) => {
          const pasted = event.clipboardData.getData("text");
          const input = event.currentTarget;
          const start = input.selectionStart ?? 0;
          const end = input.selectionEnd ?? 0;
          if (start !== 0 || end !== input.value.length) return;
          event.preventDefault();
          const next = parsePastedNumber(pasted, options);
          commit(next, formatNumericText(next, options).replace(/[^\d,-]/g, "").length);
        }}
        onBlur={(event) => {
          const finalized = finalizeNumericText(value);
          if (finalized !== value) onValueChange(finalized);
          onBlur?.(event);
        }}
        className={cn("tabular-nums", Boolean(unit) && "pr-14", className)}
      />
      {Boolean(unit) && (
        <span className="text-muted-foreground in-[form]:peer-placeholder-shown:text-muted-foreground/45 pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium">
          {unit}
        </span>
      )}
    </div>
  );
};
