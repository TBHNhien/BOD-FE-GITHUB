"use client";

import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
} from "@/shared/components";
import type { IndustryRecord } from "../types/industry.type";

interface IndustryCardListProps {
  items: IndustryRecord[];
  statusLabel: (isActive: boolean) => string;
  rowActions: (record: IndustryRecord) => {
    onEdit: () => void;
    editLabel?: string;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
}

/** Danh sách thẻ xếp dọc chỉ dành cho mobile (< 768px). */
export const IndustryCardList = ({ items, statusLabel, rowActions }: IndustryCardListProps) => (
  <div className="space-y-3 md:hidden">
    {items.map((industry) => {
      const actions = rowActions(industry);
      return (
        <div
          key={industry.id}
          tabIndex={0}
          onClick={actions.onEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              actions.onEdit();
            }
          }}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary cursor-pointer rounded-2xl border p-4 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-primary font-mono text-xs font-semibold">{industry.code}</div>
              <h3 className="text-foreground text-base font-bold">{industry.name}</h3>
            </div>
            <div className="flex shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <StatusBadge
                tone={industry.isActive ? "success" : "neutral"}
                className="whitespace-nowrap"
              >
                {statusLabel(industry.isActive)}
              </StatusBadge>
              <RowActionsMenu {...actions} />
            </div>
          </div>
          {Boolean(industry.description) && (
            <TruncatedText
              text={industry.description!}
              lines={2}
              className="text-muted-foreground border-border mt-3 border-t pt-3 text-xs"
            />
          )}
        </div>
      );
    })}
  </div>
);
