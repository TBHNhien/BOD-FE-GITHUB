"use client";

import { RowActionsMenu, StatusBadge, type RowActionItem } from "@/shared/components";
import type { RoleListItem } from "../types/role.type";

interface RoleCardListProps {
  items: RoleListItem[];
  statusLabel: (isActive: boolean) => string;
  localeName: (record: RoleListItem) => string;
  rowActions: (record: RoleListItem) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
  onOpenDetail: (record: RoleListItem) => void;
}

export const RoleCardList = ({
  items,
  statusLabel,
  localeName,
  rowActions,
  onOpenDetail,
}: RoleCardListProps) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {items.map((role) => {
      const actions = rowActions(role);
      return (
        <div
          key={role.id}
          role="button"
          tabIndex={0}
          onClick={() => onOpenDetail(role)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenDetail(role);
            }
          }}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-foreground text-base leading-snug font-bold">
                {localeName(role)}
              </h3>
              <p className="text-muted-foreground mt-0.5 text-xs">{role.nameEn}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <StatusBadge
                tone={role.isActive ? "success" : "neutral"}
                className="whitespace-nowrap"
              >
                {statusLabel(role.isActive)}
              </StatusBadge>
              <RowActionsMenu {...actions} />
            </div>
          </div>
        </div>
      );
    })}
  </div>
);
