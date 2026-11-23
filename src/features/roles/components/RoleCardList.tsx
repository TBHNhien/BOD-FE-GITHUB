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
}

/** Danh sách thẻ xếp dọc chỉ dành cho mobile (< 768px). */
export const RoleCardList = ({ items, statusLabel, localeName, rowActions }: RoleCardListProps) => (
  <div className="space-y-3 md:hidden">
    {items.map((role) => {
      const actions = rowActions(role);
      return (
        <div
          key={role.id}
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
              <div className="text-primary font-mono text-xs font-semibold">{role.code}</div>
              <h3 className="text-foreground text-base font-bold">{localeName(role)}</h3>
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
