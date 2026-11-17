"use client";

import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { cn } from "@/shared/utils/cn";

const ALL_OPTION_VALUE = "__all__";

export interface FilterSelectOption {
  value: string;
  label: string;
}

export interface FilterSelectProps {
  label?: string;
  value: string;
  onChange: (nextValue: string) => void;
  options: readonly FilterSelectOption[];
  placeholder?: string;
  allLabel?: string;
  showAllOption?: boolean;
  className?: string;
}

export const FilterSelect = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  allLabel = "Tất cả",
  showAllOption = true,
  className,
}: FilterSelectProps) => (
  <div className={cn(label ? "space-y-1.5" : undefined, className)}>
    {Boolean(label) && <Label className="text-muted-foreground text-xs font-medium">{label}</Label>}
    <Select
      value={value || (showAllOption ? ALL_OPTION_VALUE : "")}
      onValueChange={(next) => onChange(next === ALL_OPTION_VALUE ? "" : next)}
    >
      <SelectTrigger className="bg-background h-9 w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {showAllOption && <SelectItem value={ALL_OPTION_VALUE}>{allLabel}</SelectItem>}
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);
