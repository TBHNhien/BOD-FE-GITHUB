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
  ...rest
}: FilterInputProps) => (
  <div className={cn("space-y-1.5", containerClassName)}>
    {Boolean(label) && <Label className="text-muted-foreground text-xs font-medium">{label}</Label>}
    <Input
      {...rest}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn("bg-background h-9", className)}
    />
  </div>
);
