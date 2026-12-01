"use client";

import type { InputHTMLAttributes } from "react";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/utils/cn";
import { DateInput } from "../form/DateInput";
import { NumericInput } from "../form/NumericInput";

export interface FilterInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value"
> {
  label?: string;
  /** `type="number"`: chuỗi số chuẩn (`1000000`); `type="date"`: `YYYY-MM-DD`. */
  value: string;
  onChange: (nextValue: string) => void;
  containerClassName?: string;
  /** Chỉ cho `type="number"`. */
  unit?: string;
  maxFractionDigits?: number;
  /** Tắt phân tách hàng nghìn cho mã/ID. */
  grouping?: boolean;
}

export const FilterInput = ({
  label,
  value,
  onChange,
  containerClassName,
  className,
  type,
  unit,
  maxFractionDigits,
  grouping,
  ...rest
}: FilterInputProps) => {
  const hasLabel = Boolean(label);
  const fieldClassName = cn(
    "text-xs hover:border-foreground/25",
    hasLabel ? "bg-background/70 focus-visible:bg-card h-10" : "bg-background h-9",
    className,
  );

  const control = (() => {
    if (type === "date") {
      return (
        <DateInput
          id={rest.id}
          name={rest.name}
          value={value}
          onChange={onChange}
          disabled={rest.disabled}
          placeholder={rest.placeholder}
          inputClassName={fieldClassName}
        />
      );
    }
    if (type === "number") {
      return (
        <NumericInput
          {...rest}
          value={value}
          onValueChange={onChange}
          unit={unit}
          maxFractionDigits={maxFractionDigits}
          grouping={grouping}
          allowNegative={rest.min === undefined || Number(rest.min) < 0}
          className={fieldClassName}
        />
      );
    }
    return (
      <Input
        {...rest}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={fieldClassName}
      />
    );
  })();

  return (
    <div className={cn(hasLabel ? "space-y-2" : undefined, containerClassName)}>
      {hasLabel && <Label className="text-foreground text-xs font-semibold">{label}</Label>}
      {control}
    </div>
  );
};
