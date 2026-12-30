"use client";

import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { cn } from "@/shared/utils/cn";
import { Switch } from "@/shared/ui/switch";
import { FieldLabel } from "./FieldLabel";

export interface SwitchFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  description?: string;
  disabled?: boolean;
  /** Flat divided rows inside an existing section card. */
  variant?: "default" | "plain";
}

export const SwitchField = <TValues extends FieldValues>({
  name,
  label,
  tooltip,
  description,
  disabled,
  variant = "default",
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
            className={cn(
              "flex items-center justify-between gap-4",
              variant === "plain" ? "py-3" : "border-border bg-background rounded-xl border p-3",
            )}
          >
            <div className="space-y-0.5">
              <FieldLabel htmlFor={name} label={label} tooltip={tooltip} />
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
