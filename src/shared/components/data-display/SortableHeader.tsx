"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/shared/utils/cn";

export type SortableHeaderDirection = "asc" | "desc" | null;

export interface SortableHeaderProps {
  label: string;
  /** `null` khi cột này không phải cột đang sắp xếp. */
  direction: SortableHeaderDirection;
  onToggle: () => void;
}

/** Tiêu đề cột bấm để sắp xếp — dùng làm `header` trong column config của `DataTable`. */
export const SortableHeader = ({ label, direction, onToggle }: SortableHeaderProps) => {
  const iconClass = "size-3.5 shrink-0";

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      className={cn(
        "hover:text-foreground focus-visible:ring-ring/50 inline-flex cursor-pointer items-center gap-1 rounded-sm text-xs font-semibold tracking-wider uppercase outline-none focus-visible:ring-[3px]",
        direction !== null && "text-foreground",
      )}
    >
      {label}
      {direction === "asc" && <ArrowUp className={iconClass} />}
      {direction === "desc" && <ArrowDown className={iconClass} />}
      {direction === null && <ArrowUpDown className={cn(iconClass, "opacity-50")} />}
    </button>
  );
};
