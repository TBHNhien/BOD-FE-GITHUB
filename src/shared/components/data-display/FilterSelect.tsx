"use client";

import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { cn } from "@/shared/utils/cn";
import { tm } from "@/shared/utils/message.utils";

const ALL_OPTION_VALUE = "__all__";

export interface FilterSelectOption {
  value: string;
  label: string;
}

export interface FilterSelectProps {
  label?: string;
  /** Chữ "Nhãn:" đứng trước giá trị ngay trong ô, khi ô không có nhãn phía trên. */
  prefix?: string;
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
  prefix,
  value,
  onChange,
  options,
  placeholder,
  allLabel = "labels.common.all",
  showAllOption = true,
  className,
}: FilterSelectProps) => {
  const hasLabel = Boolean(label);

  return (
    <div className={cn(hasLabel ? "space-y-2" : undefined, className)}>
      {hasLabel && <Label className="text-foreground text-xs font-semibold">{label}</Label>}
      <Select
        value={value || (showAllOption ? ALL_OPTION_VALUE : "")}
        onValueChange={(next) => onChange(next === ALL_OPTION_VALUE ? "" : next)}
      >
        <SelectTrigger
          className={cn(
            "hover:border-foreground/25 w-full text-xs",
            hasLabel ? "bg-background/70 focus-visible:bg-card h-10" : "bg-background h-9",
          )}
        >
          <span className="flex min-w-0 items-center gap-1">
            {Boolean(prefix) && (
              <span className="text-muted-foreground shrink-0 font-medium">{prefix}:</span>
            )}
            <span className={cn("truncate", Boolean(prefix) && "text-foreground font-semibold")}>
              <SelectValue placeholder={placeholder} />
            </span>
          </span>
        </SelectTrigger>
        <SelectContent position="popper">
          {showAllOption && (
            <SelectItem value={ALL_OPTION_VALUE} className="text-xs">
              {tm(allLabel)}
            </SelectItem>
          )}
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value} className="text-xs">
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
