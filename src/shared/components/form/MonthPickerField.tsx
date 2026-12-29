"use client";

import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";
import { MonthInput } from "./MonthInput";
import { tlOptional } from "@/shared/utils/literal.utils";

export interface MonthPickerFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  disabled?: boolean;
  /** Chặn chọn tháng ngoài khoảng (`YYYY-MM`). */
  minMonth?: string;
  maxMonth?: string;
}

export const MonthPickerField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  tooltip,
  disabled,
  minMonth,
  maxMonth,
}: MonthPickerFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = tlOptional(fieldState.error?.message);

        return (
          <div className="space-y-1.5" data-field={name}>
            <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
            <MonthInput
              id={name}
              name={field.name}
              inputRef={field.ref}
              value={typeof field.value === "string" ? field.value : ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              minMonth={minMonth || undefined}
              maxMonth={maxMonth || undefined}
              disabled={isDisabled}
              invalid={Boolean(errorMessage)}
            />
            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};
