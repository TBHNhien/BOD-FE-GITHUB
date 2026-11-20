"use client";

import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { DateInput } from "./DateInput";

export interface DatePickerFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  required?: boolean;
  disabled?: boolean;
  /** Chặn chọn ngày ngoài khoảng (`YYYY-MM-DD`) — VD: ngày kết thúc không trước ngày bắt đầu. */
  minDate?: string;
  maxDate?: string;
  helperText?: string;
}

export const DatePickerField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  disabled,
  minDate,
  maxDate,
  helperText,
}: DatePickerFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = fieldState.error?.message;

        return (
          <div className="space-y-1.5" data-field={name}>
            <Label htmlFor={name} className="text-foreground text-sm font-medium">
              {label}
              {required && <span className="text-destructive ml-0.5">*</span>}
            </Label>
            <DateInput
              id={name}
              name={field.name}
              inputRef={field.ref}
              value={typeof field.value === "string" ? field.value : ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              minDate={minDate || undefined}
              maxDate={maxDate || undefined}
              disabled={isDisabled}
              invalid={Boolean(errorMessage)}
            />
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
