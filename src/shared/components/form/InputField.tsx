"use client";

import type { InputHTMLAttributes } from "react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/utils/cn";

export interface InputFieldProps<TValues extends FieldValues> extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name"
> {
  name: Path<TValues>;
  label: string;
  required?: boolean;
  helperText?: string;
}

export const InputField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  helperText,
  disabled,
  type = "text",
  className,
  ...rest
}: InputFieldProps<TValues>) => {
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
              {...rest}
              id={name}
              name={field.name}
              ref={field.ref}
              type={type}
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage)}
              value={field.value ?? ""}
              onBlur={field.onBlur}
              onChange={(e) => {
                if (type === "number") {
                  const raw = e.target.value;
                  field.onChange(raw === "" ? 0 : Number(raw));
                  return;
                }
                field.onChange(e.target.value);
              }}
              className={cn("bg-background h-9", className)}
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
