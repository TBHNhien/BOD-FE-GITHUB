"use client";

import type { LucideIcon } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { cn } from "@/shared/utils/cn";

export interface FilterPillOption {
  value: string;
  label: string;
}

export interface FilterPillSelectProps {
  /** Bỏ trống khi pill không cần icon (VD "Hiển thị: Objective & KR"). */
  icon?: LucideIcon;
  /** Nhãn hiển thị trước giá trị, VD "Đơn vị" → "Đơn vị: Toàn Mebisoft". */
  label: string;
  value: string;
  /** Nhãn hiển thị do màn hình cung cấp khi cần hiện giá trị ngay từ HTML ban đầu. */
  selectedLabel?: string;
  options: readonly FilterPillOption[];
  /** Bỏ trống khi bộ lọc chưa có tham số phía BE (pill chỉ hiển thị giá trị mặc định). */
  onChange?: (nextValue: string) => void;
  /** Cao `h-9` (ngang nút `AppButton` mặc định) thay vì `h-10`. */
  compact?: boolean;
}

/** Bộ lọc dạng viên thuốc (icon + "Nhãn: giá trị" + mũi tên) cho thanh lọc đầu trang báo cáo. */
export const FilterPillSelect = ({
  icon: Icon,
  label,
  value,
  selectedLabel,
  options,
  onChange,
  compact = false,
}: FilterPillSelectProps) => (
  <Select value={value} onValueChange={(next) => onChange?.(next)}>
    <SelectTrigger
      className={cn(
        // Luôn một hàng: tên dài cắt "…" trong bề ngang màn hình (BOD), mở danh sách để đọc đủ.
        "bg-card w-fit max-w-[calc(100vw-2rem)] min-w-0 gap-2 rounded-full px-3.5 text-xs shadow-2xs",
        compact ? "h-9" : "h-10",
      )}
    >
      {Icon && <Icon className="text-primary size-4 shrink-0" />}
      {Boolean(label) && (
        <span className="text-muted-foreground shrink-0 font-medium">{label}:</span>
      )}
      <span className="text-foreground min-w-0 truncate font-semibold">
        <SelectValue>{selectedLabel}</SelectValue>
      </span>
    </SelectTrigger>
    <SelectContent position="popper" className="max-w-[calc(100vw-2rem)]">
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value} className="text-xs">
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
