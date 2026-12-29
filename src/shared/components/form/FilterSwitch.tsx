"use client";

import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";

export interface FilterSwitchProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

/** Ô bật/tắt cho bộ lọc (không cần React Hook Form): cùng dáng với `SwitchField`. */
export const FilterSwitch = ({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled,
}: FilterSwitchProps) => (
  <div className="border-border bg-background flex items-center justify-between gap-4 rounded-xl border p-3">
    <div className="space-y-0.5">
      <Label htmlFor={id} className="text-foreground text-sm font-medium">
        {label}
      </Label>
      {Boolean(description) && <p className="text-muted-foreground text-xs">{description}</p>}
    </div>
    <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
  </div>
);
