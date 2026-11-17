"use client";

import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

export interface DatePickerFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  required?: boolean;
  disabled?: boolean;
}

export const DatePickerField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  disabled,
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
            <Input
              id={name}
              name={field.name}
              ref={field.ref}
              type="date"
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage)}
              value={field.value ?? ""}
              onBlur={field.onBlur}
              onChange={(e) => field.onChange(e.target.value)}
              className="bg-background h-9"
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
