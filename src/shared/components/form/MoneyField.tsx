"use client";

import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

export interface MoneyFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  unit?: string;
  required?: boolean;
  disabled?: boolean;
  step?: string;
  min?: number;
}

export const MoneyField = <TValues extends FieldValues>({
  name,
  label,
  unit = "tỷ VNĐ",
  required = false,
  disabled,
  step = "0.1",
  min = 0,
}: MoneyFieldProps<TValues>) => {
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
            <div className="relative">
              <Input
                id={name}
                name={field.name}
                ref={field.ref}
                type="number"
                step={step}
                min={min}
                disabled={isDisabled}
                aria-invalid={Boolean(errorMessage)}
                value={field.value ?? ""}
                onBlur={field.onBlur}
                onChange={(e) => {
                  const raw = e.target.value;
                  field.onChange(raw === "" ? 0 : Number(raw));
                }}
                className="bg-background h-9 pr-16"
              />
              <span className="text-muted-foreground pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium">
                {unit}
              </span>
            </div>
            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};
