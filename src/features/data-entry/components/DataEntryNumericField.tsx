"use client";

import { ArrowUpLeft, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { AppButton, AppTooltip, NumericInput } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatDecimal,
  formatNumber,
  formatVndCurrency,
  formatVndReadable,
} from "@/shared/utils/format.utils";

export interface DataEntryNumericFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  mode?: "money" | "number";
  unit?: string;
  required?: boolean;
  disabled?: boolean;
  allowNegative?: boolean;
  maxFractionDigits?: number;
  maxIntegerDigits?: number;
  placeholder?: string;
  /** Giá trị tháng trước (`undefined` = không hiện dòng gợi ý; `null` = tháng trước chưa nhập). */
  previousValue?: number | null;
  helperText?: string;
}

const formatPreviousHint = (
  value: number,
  mode: "money" | "number",
  unit?: string,
  maxFractionDigits = 0,
): string => {
  if (mode === "money") return formatVndCurrency(value);
  const formatted = maxFractionDigits > 0 ? formatDecimal(value) : formatNumber(value);
  return unit ? `${formatted} ${unit}` : formatted;
};

/**
 * Ô nhập số chuyên dụng cho màn Nhập số liệu:
 * - Căn phải + `tabular-nums` + phân tách hàng nghìn live
 * - `null` hiện placeholder “Chưa nhập” (tách biệt với `0`)
 * - Nút icon-only đặt về chưa nhập
 * - Dòng gợi ý tháng trước kèm nút icon-only điền nhanh số tháng trước
 */
export const DataEntryNumericField = <TValues extends FieldValues>({
  name,
  label,
  mode = "money",
  unit,
  required = false,
  disabled = false,
  allowNegative = false,
  maxFractionDigits,
  maxIntegerDigits,
  placeholder,
  previousValue,
  helperText,
}: DataEntryNumericFieldProps<TValues>) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const { control } = useFormContext<TValues>();

  const resolvedUnit = unit ?? (mode === "money" ? "đ" : undefined);
  const resolvedFractionDigits = maxFractionDigits ?? 0;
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
        const readable = mode === "money" ? formatVndReadable(canonical) : null;

        const formattedPrev =
          previousValue !== undefined && previousValue !== null
            ? formatPreviousHint(previousValue, mode, resolvedUnit, resolvedFractionDigits)
            : null;

        return (
          <div className="space-y-1.5" data-field={name}>
            <div className="flex min-h-5 items-center justify-between gap-2">
              <label htmlFor={name} className="text-foreground text-sm leading-snug font-medium">
                {label}
                {required && <span className="text-destructive ml-0.5">*</span>}
              </label>
              {hasValue && !isDisabled && (
                <AppTooltip content={t("clearField", { label })}>
                  <AppButton
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    tabIndex={-1}
                    aria-label={t("clearField", { label })}
                    onClick={() => field.onChange("")}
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
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage)}
              placeholder={placeholder ?? t("notEnteredPlaceholder")}
              unit={resolvedUnit}
              allowNegative={allowNegative}
              maxFractionDigits={resolvedFractionDigits}
              maxIntegerDigits={resolvedMaxIntegerDigits}
              className={cn(
                "bg-background h-9 text-right font-medium",
                !hasValue && "placeholder:text-muted-foreground/55 placeholder:font-normal",
              )}
            />

            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}

            {!errorMessage && (
              <div className="flex min-h-5 flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs">
                <div className="text-muted-foreground inline-flex min-w-0 items-center gap-1 tabular-nums">
                  {previousValue !== undefined && (
                    <>
                      <span>
                        {formattedPrev
                          ? t("prevMonthHint", { value: formattedPrev })
                          : t("prevMonthEmpty")}
                      </span>
                      {formattedPrev && !isDisabled && (
                        <AppTooltip content={t("applyPrevValue", { value: formattedPrev, label })}>
                          <AppButton
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            tabIndex={-1}
                            aria-label={t("applyPrevValue", { value: formattedPrev, label })}
                            onClick={() => field.onChange(String(previousValue))}
                            className="text-primary hover:bg-accent size-5 shrink-0"
                          >
                            <ArrowUpLeft className="size-3.5" />
                          </AppButton>
                        </AppTooltip>
                      )}
                    </>
                  )}
                  {previousValue === undefined && Boolean(helperText) && <span>{helperText}</span>}
                </div>

                {Boolean(readable) && (
                  <span className="text-muted-foreground shrink-0 font-medium tabular-nums">
                    {tCommon("moneyReadable", { value: readable! })}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      }}
    />
  );
};
