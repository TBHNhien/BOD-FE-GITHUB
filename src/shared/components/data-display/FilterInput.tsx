"use client";

import type { InputHTMLAttributes } from "react";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/utils/cn";

export interface FilterInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value"
> {
  label?: string;
  value: string;
  onChange: (nextValue: string) => void;
  containerClassName?: string;
}

export const FilterInput = ({
  label,
  value,
  onChange,
  containerClassName,
  className,
  type,
  ...rest
}: FilterInputProps) => {
  const hasLabel = Boolean(label);
  const isNumericOrDate = type === "number" || type === "date";

  return (
    <div className={cn(hasLabel ? "space-y-2" : undefined, containerClassName)}>
      {hasLabel && <Label className="text-foreground text-xs font-semibold">{label}</Label>}
      <Input
        {...rest}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "hover:border-foreground/25",
          hasLabel ? "bg-background/70 focus-visible:bg-card h-10" : "bg-background h-9",
          isNumericOrDate && "tabular-nums",
          className,
        )}
      />
    </div>
  );
};
