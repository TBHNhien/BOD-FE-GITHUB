"use client";

import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";

export interface SwitchFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  description?: string;
  disabled?: boolean;
}

export const SwitchField = <TValues extends FieldValues>({
  name,
  label,
  description,
  disabled,
}: SwitchFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);

        return (
          <div
            data-field={name}
            className="border-border bg-background flex items-center justify-between gap-4 rounded-xl border p-3"
          >
            <div className="space-y-0.5">
              <Label htmlFor={name} className="text-foreground text-sm font-medium">
                {label}
              </Label>
              {Boolean(description) && (
                <p className="text-muted-foreground text-xs">{description}</p>
              )}
            </div>
            <Switch
              id={name}
              disabled={isDisabled}
              checked={Boolean(field.value)}
              onCheckedChange={field.onChange}
            />
          </div>
        );
      }}
    />
  );
};
