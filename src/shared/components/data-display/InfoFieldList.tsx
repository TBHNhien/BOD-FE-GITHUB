"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";

export interface InfoFieldRow {
  /** Key ổn định — tránh dùng `label` khi i18n đổi. */
  id: string;
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
}

export interface InfoFieldListProps {
  rows: readonly InfoFieldRow[];
  className?: string;
  /** Cột nhãn cố định trên `sm+` để value thẳng hàng (Designer). */
  labelWidthClassName?: string;
}

/**
 * Khối key–value read-only đồng bộ Designer:
 * `[icon] label | value` — chỉ dùng trong DetailSheet / Drawer view (read-only).
 * Không dùng trên page/SectionCard; không dùng cho Drawer create/edit (form fields).
 */
export const InfoFieldList = ({
  rows,
  className,
  labelWidthClassName = "w-40",
}: InfoFieldListProps) => (
  <dl className={cn("divide-border divide-y", className)}>
    {rows.map((row) => {
      const Icon = row.icon;
      return (
        <div key={row.id} className="flex items-center gap-4 py-3">
          <dt
            className={cn(
              "text-muted-foreground flex shrink-0 items-center gap-2 text-sm",
              labelWidthClassName,
            )}
          >
            {Boolean(Icon) && Icon ? <Icon aria-hidden className="size-4 shrink-0" /> : null}
            <span className="min-w-0 leading-snug">{row.label}</span>
          </dt>
          <dd className="text-foreground min-w-0 flex-1 text-sm leading-snug font-semibold wrap-break-word tabular-nums">
            {row.value}
          </dd>
        </div>
      );
    })}
  </dl>
);
