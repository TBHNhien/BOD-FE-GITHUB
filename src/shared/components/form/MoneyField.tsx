"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";
import { formatVndReadable } from "@/shared/utils/format.utils";
import { NumericInput } from "./NumericInput";
import { getDongSymbol } from "@/shared/utils/active-locale";
import { tlOptional } from "@/shared/utils/literal.utils";

export interface MoneyFieldProps<TValues extends FieldValues> {
  /** Field chứa số tiền dạng chuỗi chuẩn (`"20350000000"`), rỗng là `""`. */
  name: Path<TValues>;
  label: string;
  /** Mã tiền tệ ISO; VND hiển thị `đ` và gợi ý đọc nhanh (tỷ/triệu). */
  currency?: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  disabled?: boolean;
  allowNegative?: boolean;
  /** Mặc định: VND 0 (đồng không có phần lẻ), loại tiền khác 2. */
  maxFractionDigits?: number;
  placeholder?: string;
  helperText?: string;
  /** Phần gắn ngay sau nhãn (VD badge trạng thái "Đang dùng đề xuất"). */
  labelAddon?: ReactNode;
}

const MAX_MONEY_INTEGER_DIGITS = 17;

/** Ô nhập tiền theo đơn vị gốc, tự định dạng `1.000.000.000` khi gõ. */
export const MoneyField = <TValues extends FieldValues>({
  name,
  label,
  currency = "VND",
  required = false,
  tooltip,
  disabled,
  allowNegative = false,
  maxFractionDigits,
  placeholder,
  helperText,
  labelAddon,
}: MoneyFieldProps<TValues>) => {
  const t = useTranslations("common");
  const { control } = useFormContext<TValues>();
  const code = currency.trim().toUpperCase();
  const isVnd = code === "VND" || code === "";

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = tlOptional(fieldState.error?.message);
        const canonical = typeof field.value === "string" ? field.value : "";
        const readable = isVnd ? formatVndReadable(canonical) : null;

        return (
          <div className="space-y-1.5" data-field={name}>
            <div className="flex flex-wrap items-center gap-2">
              <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
              {labelAddon}
            </div>
            <NumericInput
              id={name}
              name={field.name}
              inputRef={field.ref}
              value={canonical}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage)}
              placeholder={placeholder ?? "0"}
              unit={isVnd ? getDongSymbol() : code}
              allowNegative={allowNegative}
              maxFractionDigits={maxFractionDigits ?? (isVnd ? 0 : 2)}
              maxIntegerDigits={MAX_MONEY_INTEGER_DIGITS}
              className="bg-background h-9"
            />
            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}
            {!errorMessage && Boolean(readable) && (
              <p className="text-muted-foreground text-xs tabular-nums">
                {t("moneyReadable", { value: readable! })}
              </p>
            )}
            {!errorMessage && Boolean(helperText) && (
              <p className="text-muted-foreground text-xs whitespace-pre-line">{helperText}</p>
            )}
          </div>
        );
      }}
    />
  );
};
