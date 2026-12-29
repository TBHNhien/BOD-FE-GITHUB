"use client";

import { useState } from "react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";
import { Slider } from "@/shared/ui/slider";
import { numberToNumericText, numericTextToNumber } from "@/shared/utils/numeric-text";
import { NumericInput } from "./NumericInput";
import { tmOptional } from "@/shared/utils/message.utils";

export interface SliderFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  helperText?: string;
  disabled?: boolean;
  min?: number;
  max?: number;
  /** Bước của thanh kéo (mặc định 1). */
  step?: number;
  /** Số chữ số thập phân được gõ ở ô số bên cạnh (mặc định 0). */
  maxFractionDigits?: number;
  /** Đơn vị ở cuối ô số (VD: `%`). */
  unit?: string;
}

/**
 * Thanh kéo + ô số đồng bộ hai chiều: kéo để chọn nhanh, gõ để nhập số chính xác.
 * Giá trị form là `number`.
 */
export const SliderField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  tooltip,
  helperText,
  disabled,
  min = 0,
  max = 100,
  step = 1,
  maxFractionDigits = 0,
  unit,
}: SliderFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = tmOptional(fieldState.error?.message);
        const value = typeof field.value === "number" ? field.value : min;

        return (
          <div className="space-y-1.5" data-field={name}>
            <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
            <div className="flex items-center gap-4">
              <Slider
                aria-label={label}
                min={min}
                max={max}
                step={step}
                disabled={isDisabled}
                value={[Math.min(max, Math.max(min, value))]}
                onValueChange={([next]) => {
                  setDraft(null);
                  field.onChange(next);
                }}
                onValueCommit={() => field.onBlur()}
                className="flex-1"
              />
              <NumericInput
                id={name}
                name={field.name}
                inputRef={field.ref}
                value={draft ?? numberToNumericText(value)}
                unit={unit}
                allowNegative={min < 0}
                maxFractionDigits={maxFractionDigits}
                disabled={isDisabled}
                aria-invalid={Boolean(errorMessage)}
                onValueChange={(next) => {
                  setDraft(next);
                  field.onChange(numericTextToNumber(next) ?? 0);
                }}
                onBlur={() => {
                  setDraft(null);
                  field.onBlur();
                }}
                className="bg-background h-9 w-28"
              />
            </div>
            {Boolean(helperText && !errorMessage) && (
              <p className="text-muted-foreground text-xs">{helperText}</p>
            )}
            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};
