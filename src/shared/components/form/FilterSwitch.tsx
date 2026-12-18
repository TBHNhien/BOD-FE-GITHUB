"use client";

import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";

export interface FilterSwitchProps {
  id: string;
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** Ô bật/tắt cho bộ lọc (không cần React Hook Form): cùng dáng với `SwitchField`. */
export const FilterSwitch = ({ id, label, checked, onCheckedChange }: FilterSwitchProps) => (
  <div className="border-border bg-background flex items-center justify-between gap-4 rounded-xl border p-3">
    <Label htmlFor={id} className="text-foreground text-sm font-medium">
      {label}
    </Label>
    <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
  </div>
);
