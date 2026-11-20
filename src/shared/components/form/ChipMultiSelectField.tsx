"use client";

import { Check } from "lucide-react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/utils/cn";
import { AppButton } from "../data-display/AppButton";

export interface ChipMultiSelectOption {
  value: number;
  label: string;
  /** Option không còn hoạt động: vẫn chọn được nhưng hiển thị kèm `inactiveLabel`. */
  inactive?: boolean;
}

export interface ChipMultiSelectFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  options: readonly ChipMultiSelectOption[];
  helperText?: string;
  emptyText?: string;
  inactiveLabel?: string;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
}

const toIdList = (value: unknown): number[] =>
  Array.isArray(value) ? value.filter((item): item is number => typeof item === "number") : [];

/**
 * Chọn nhiều bằng các chip bật/tắt — hợp với danh mục ngắn (lĩnh vực, nhãn).
 * Giá trị đang chọn mà không còn trong `options` vẫn được giữ và hiển thị dạng `#id`.
 */
export const ChipMultiSelectField = <TValues extends FieldValues>({
  name,
  label,
  options,
  helperText,
  emptyText = "—",
  inactiveLabel,
  required = false,
  disabled,
  loading = false,
}: ChipMultiSelectFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = fieldState.error?.message;
        const selectedIds = toIdList(field.value);
        const knownIds = new Set(options.map((option) => option.value));
        const orphanOptions: ChipMultiSelectOption[] = selectedIds
          .filter((id) => !knownIds.has(id))
          .map((id) => ({ value: id, label: `#${id}` }));
        const renderedOptions = [...options, ...orphanOptions];

        const toggle = (id: number) => {
          const next = selectedIds.includes(id)
            ? selectedIds.filter((item) => item !== id)
            : [...selectedIds, id];
          field.onChange(next);
          field.onBlur();
        };

        return (
          <div className="space-y-1.5" data-field={name}>
            <Label className="text-foreground text-sm font-medium">
              {label}
              {required && <span className="text-destructive ml-0.5">*</span>}
            </Label>

            <div role="group" aria-label={label} className="flex flex-wrap gap-2">
              {renderedOptions.map((option) => {
                const selected = selectedIds.includes(option.value);
                return (
                  <AppButton
                    key={option.value}
                    type="button"
                    size="sm"
                    variant={selected ? "default" : "outline"}
                    aria-pressed={selected}
                    disabled={isDisabled}
                    leftIcon={selected ? <Check className="size-3.5" /> : undefined}
                    onClick={() => toggle(option.value)}
                    className={cn("rounded-full", option.inactive && !selected && "opacity-70")}
                  >
                    {option.label}
                    {Boolean(option.inactive && inactiveLabel) && (
                      <span className="text-xs font-normal opacity-80">({inactiveLabel})</span>
                    )}
                  </AppButton>
                );
              })}
            </div>

            {!loading && renderedOptions.length === 0 && (
              <p className="text-muted-foreground text-xs">{emptyText}</p>
            )}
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
