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
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
  onOpenDetail: (record: IndustryRecord) => void;
}

export const IndustryCardList = ({
  items,
  statusLabel,
  rowActions,
  onOpenDetail,
}: IndustryCardListProps) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {items.map((industry) => {
      const actions = rowActions(industry);
      return (
        <div
          key={industry.id}
          role="button"
          tabIndex={0}
          onClick={() => onOpenDetail(industry)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenDetail(industry);
            }
          }}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-foreground text-base leading-snug font-bold">{industry.name}</h3>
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
              className="text-muted-foreground border-border mt-auto border-t pt-3 text-xs"
            />
          )}
        </div>
      );
    })}
  </div>
);
