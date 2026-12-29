"use client";

import { useEffect, useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Controller,
  useFormContext,
  type ControllerRenderProps,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { FieldLabel } from "./FieldLabel";
import { cn } from "@/shared/utils/cn";
import { numberToNumericText, numericTextToNumber } from "@/shared/utils/numeric-text";
import { AppButton } from "../data-display/AppButton";
import { NumericInput } from "./NumericInput";
import { tlOptional } from "@/shared/utils/literal.utils";

export interface InputFieldProps<TValues extends FieldValues> extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name"
> {
  name: Path<TValues>;
  label: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  helperText?: string;
  /** Đơn vị hiển thị ở cuối ô số (VD: `%`, `ngày`). */
  unit?: string;
  /** Ô số: giá trị ban đầu khi form chưa có (kể cả sau `reset`) — nạp lặng lẽ, không đánh dấu form đã sửa. */
  initialValue?: number;
}

/** Số chữ số thập phân suy từ `step` (`"0.5"` → 1, `"0.01"` → 2, mặc định số nguyên). */
const fractionDigitsOf = (step: InputHTMLAttributes<HTMLInputElement>["step"]): number => {
  const text = step === undefined ? "" : String(step);
  const dot = text.indexOf(".");
  return dot >= 0 ? text.length - dot - 1 : 0;
};

/**
 * Ô số dùng chung bộ định dạng vi-VN của `NumericInput`. Khi đang gõ có thể để trống tạm
 * (giá trị form nhận 0), rời ô sẽ hiển thị lại số thật — không còn `007` hay `1e5`.
 */
const NumberFieldInput = <TValues extends FieldValues>({
  field,
  step,
  min,
  unit,
  initialValue,
  className,
  ...rest
}: {
  field: ControllerRenderProps<TValues, Path<TValues>>;
  initialValue?: number;
  step: InputHTMLAttributes<HTMLInputElement>["step"];
  min: InputHTMLAttributes<HTMLInputElement>["min"];
  unit?: string;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "type" | "step" | "min"
>) => {
  const { setValue, getValues } = useFormContext<TValues>();
  const [draft, setDraft] = useState<string | null>(null);
  const fieldValue = typeof field.value === "number" ? field.value : null;
  const missing = field.value === undefined || field.value === null;

  useEffect(() => {
    if (!missing || initialValue === undefined) return;
    // Đọc giá trị hiện tại của form, không tin `missing` của lần render cũ: form cha có thể vừa `reset`
    // nạp số thật (effect chạy lại trong StrictMode), ghi `initialValue` lúc đó sẽ đè mất số ấy.
    const current: unknown = getValues(field.name);
    if (current !== undefined && current !== null) return;
    setValue(field.name, initialValue as never, { shouldDirty: false, shouldValidate: false });
  }, [missing, initialValue, setValue, getValues, field.name]);
  const canonical = draft ?? numberToNumericText(fieldValue);

  return (
    <NumericInput
      {...rest}
      name={field.name}
      inputRef={field.ref}
      value={canonical}
      unit={unit}
      allowNegative={min === undefined || Number(min) < 0}
      maxFractionDigits={fractionDigitsOf(step)}
      onValueChange={(next) => {
        setDraft(next);
        field.onChange(numericTextToNumber(next) ?? 0);
      }}
      onBlur={() => {
        setDraft(null);
        field.onBlur();
      }}
      className={className}
    />
  );
};

export const InputField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  tooltip,
  helperText,
  unit,
  initialValue,
  disabled,
  type = "text",
  className,
  step,
  min,
  ...rest
}: InputFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();
  const tCommon = useTranslations("common");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = tlOptional(fieldState.error?.message);
        const resolvedType = isPassword && passwordVisible ? "text" : type;

        return (
          <div className="space-y-1.5" data-field={name}>
            <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
            {type === "number" ? (
              <NumberFieldInput
                {...rest}
                id={name}
                field={field}
                step={step}
                min={min}
                unit={unit}
                initialValue={initialValue}
                disabled={isDisabled}
                aria-invalid={Boolean(errorMessage)}
                className={cn("bg-background h-9", className)}
              />
            ) : isPassword ? (
              <div className="relative">
                <Input
                  {...rest}
                  id={name}
                  name={field.name}
                  ref={field.ref}
                  type={resolvedType}
                  step={step}
                  min={min}
                  disabled={isDisabled}
                  aria-invalid={Boolean(errorMessage)}
                  value={field.value ?? ""}
                  onBlur={field.onBlur}
                  onChange={(e) => field.onChange(e.target.value)}
                  className={cn("bg-background h-9", className, "pr-10")}
                />
                <div className="absolute inset-y-0 right-1 flex items-center">
                  <AppButton
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    disabled={isDisabled}
                    aria-label={passwordVisible ? tCommon("hidePassword") : tCommon("showPassword")}
                    aria-pressed={passwordVisible}
                    onClick={() => setPasswordVisible((prev) => !prev)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {passwordVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </AppButton>
                </div>
              </div>
            ) : (
              <Input
                {...rest}
                id={name}
                name={field.name}
                ref={field.ref}
                type={type}
                step={step}
                min={min}
                disabled={isDisabled}
                aria-invalid={Boolean(errorMessage)}
                value={field.value ?? ""}
                onBlur={field.onBlur}
                onChange={(e) => field.onChange(e.target.value)}
                className={cn("bg-background h-9", className)}
              />
            )}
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
