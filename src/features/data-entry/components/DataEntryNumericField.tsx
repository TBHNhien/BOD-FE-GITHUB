"use client";

import { RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { AppButton, AppTooltip, FieldLabel, NumericInput } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndReadable } from "@/shared/utils/format.utils";

export interface DataEntryNumericFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  mode?: "money" | "number";
  unit?: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  disabled?: boolean;
  allowNegative?: boolean;
  maxFractionDigits?: number;
  maxIntegerDigits?: number;
  placeholder?: string;
  /** Chỉ gọi khi người dùng tự gõ hoặc bấm xoá ô, không gọi khi form nạp dữ liệu. */
  onUserChange?: (next: string, previous: string) => void;
}

/**
 * Ô nhập số chuyên dụng cho màn Nhập số liệu:
 * - Căn phải + `tabular-nums` + phân tách hàng nghìn live
 * - `null` hiện placeholder “Chưa nhập” (tách biệt với `0`)
 * - Nút icon-only đặt về chưa nhập
 * - Ô tiền có một dòng đọc nhanh (≈ 1,2 tỷ đồng) để soát số chữ số
 */
export const DataEntryNumericField = <TValues extends FieldValues>({
  name,
  label,
  mode = "money",
  unit,
  required = false,
  tooltip,
  disabled = false,
  allowNegative = false,
  maxFractionDigits,
  maxIntegerDigits,
  placeholder,
  onUserChange,
}: DataEntryNumericFieldProps<TValues>) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const { control } = useFormContext<TValues>();

  const resolvedUnit = unit ?? (mode === "money" ? "đ" : undefined);
  const resolvedMaxIntegerDigits = maxIntegerDigits ?? (mode === "money" ? 17 : 7);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = fieldState.error?.message;
        const canonical = typeof field.value === "string" ? field.value : "";
        const hasValue = canonical !== "";
        const handleChange = (next: string) => {
          field.onChange(next);
          onUserChange?.(next, canonical);
        };
        const readable = mode === "money" ? formatVndReadable(canonical) : null;

        return (
          <div className="space-y-1.5" data-field={name}>
            <div className="flex min-h-5 items-center justify-between gap-2">
              <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
              {hasValue && !isDisabled && (
                <AppTooltip content={t("clearField", { label })}>
                  <AppButton
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    tabIndex={-1}
                    aria-label={t("clearField", { label })}
                    onClick={() => handleChange("")}
                    className="text-muted-foreground hover:text-foreground size-6 shrink-0"
                  >
                    <RotateCcw className="size-3.5" />
                  </AppButton>
                </AppTooltip>
              )}
            </div>

            <NumericInput
              id={name}
              name={field.name}
              inputRef={field.ref}
              value={canonical}
              onValueChange={handleChange}
              onBlur={field.onBlur}
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage)}
              placeholder={placeholder ?? t("notEnteredPlaceholder")}
              unit={resolvedUnit}
              allowNegative={allowNegative}
              maxFractionDigits={maxFractionDigits ?? 0}
              maxIntegerDigits={resolvedMaxIntegerDigits}
              className={cn(
                "bg-background h-9 text-right font-medium",
                !hasValue && "placeholder:text-muted-foreground/55 placeholder:font-normal",
              )}
            />

            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}

            {!errorMessage && Boolean(readable) && (
              <p className="text-muted-foreground text-right text-xs font-medium tabular-nums">
                {tCommon("moneyReadable", { value: readable! })}
              </p>
            )}
          </div>
        );
      }}
    />
  );
};
