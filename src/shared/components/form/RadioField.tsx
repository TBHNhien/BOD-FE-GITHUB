"use client";

import { useId } from "react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { tmOptional } from "@/shared/utils/message.utils";

export interface RadioFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  options: { value: string; label: string }[];
  disabled?: boolean;
}

/** Native radios share form disabled state, validation and keyboard navigation. */
export const RadioField = <TValues extends FieldValues>({
  name,
  label,
  options,
  disabled,
}: RadioFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();
  const id = useId();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const error = tmOptional(fieldState.error?.message);
        return (
          <div className="space-y-1.5" data-field={name}>
            {/* Use the same inline label line box as InputField. */}
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <Label asChild className="text-foreground gap-0 text-sm font-medium">
                <span>{label}</span>
              </Label>
            </span>
            <fieldset
              className="min-w-0"
              disabled={disabled || formState.disabled}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-error` : undefined}
            >
              <legend className="sr-only">{label}</legend>
              <div className="flex min-h-9 flex-wrap items-center gap-2">
                {options.map((option, index) => (
                  <label
                    key={option.value}
                    className="border-input bg-background text-foreground has-checked:border-primary/50 has-checked:bg-accent has-checked:text-accent-foreground flex h-9 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium has-disabled:opacity-50"
                  >
                    <input
                      type="radio"
                      name={field.name}
                      value={option.value}
                      checked={field.value === option.value}
                      onChange={() => field.onChange(option.value)}
                      onBlur={field.onBlur}
                      ref={index === 0 ? field.ref : undefined}
                      className="accent-primary focus-visible:ring-ring size-4 focus-visible:ring-2"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
            {error && (
              <p id={`${id}-error`} className="text-destructive text-xs font-medium">
                {error}
              </p>
            )}
          </div>
        );
      }}
    />
  );
};
