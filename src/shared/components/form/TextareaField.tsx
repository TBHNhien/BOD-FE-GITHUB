"use client";

import type { TextareaHTMLAttributes } from "react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";
import { Textarea } from "@/shared/ui/textarea";
import { cn } from "@/shared/utils/cn";
import { tlOptional } from "@/shared/utils/literal.utils";

export interface TextareaFieldProps<TValues extends FieldValues> extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "name"
> {
  name: Path<TValues>;
  label?: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
}

export const TextareaField = <TValues extends FieldValues>({
  name,
  label,
  required = false,
  tooltip,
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
        const errorMessage = tlOptional(fieldState.error?.message);

        return (
          <div className="space-y-1.5" data-field={name}>
            {Boolean(label) && (
              <FieldLabel
                htmlFor={name}
                label={label ?? ""}
                required={required}
                tooltip={tooltip}
              />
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
