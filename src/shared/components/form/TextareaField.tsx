"use client";

import type { TextareaHTMLAttributes } from "react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";
import { cn } from "@/shared/utils/cn";

export interface TextareaFieldProps<TValues extends FieldValues> extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "name"
> {
  name: Path<TValues>;
  label?: string;
  required?: boolean;
}

export const TextareaField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  disabled,
  rows = 3,
  className,
  ...rest
}: TextareaFieldProps<TValues>) => {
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
            {Boolean(label) && (
              <Label htmlFor={name} className="text-foreground text-sm font-medium">
                {label}
                {required && <span className="text-destructive ml-0.5">*</span>}
              </Label>
            )}
            <Textarea
              {...rest}
              id={name}
              name={field.name}
              ref={field.ref}
              rows={rows}
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage)}
              value={field.value ?? ""}
              onBlur={field.onBlur}
              onChange={field.onChange}
              className={cn("bg-background", className)}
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
