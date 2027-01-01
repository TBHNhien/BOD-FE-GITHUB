"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { RowActionsMenu, StatusBadge, type RowActionItem } from "@/shared/components";
import type { UserListItem } from "../types/user.type";

interface UserCardListProps {
  items: UserListItem[];
  statusLabel: (verified: boolean) => string;
  rowActions: (record: UserListItem) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
  onOpenDetail: (record: UserListItem) => void;
}

export const UserCardList = ({
  items,
  statusLabel,
  rowActions,
  onOpenDetail,
}: UserCardListProps) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {items.map((user) => {
      const actions = rowActions(user);
      return (
        <div
          key={user.id}
          role="button"
          tabIndex={0}
          onClick={() => onOpenDetail(user)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenDetail(user);
            }
          }}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-foreground text-base leading-snug font-bold">
                {formatUserDisplayName(user)}
              </h3>
              <p className="text-muted-foreground mt-0.5 text-xs">{user.email}</p>
              {Boolean(user.roleName) && (
                <p className="text-muted-foreground mt-1 text-xs">{user.roleName}</p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <StatusBadge tone={user.status ? "success" : "neutral"} className="whitespace-nowrap">
                {statusLabel(user.status)}
              </StatusBadge>
              <RowActionsMenu {...actions} />
            </div>
          </div>
        </div>
      );
    })}
  </div>
);
