"use client";

import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
} from "@/shared/components";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { auditLogRowId } from "../constants/audit-log.constants";
import type { AuditLogListItem } from "../types/audit-log.type";
import { auditActionTone, summarizeModifiedFields } from "../utils/audit-log.display";

interface AuditLogCardListProps {
  items: AuditLogListItem[];
  actionLabel: (action: string) => string;
  entityLabel: (table: string) => string;
  maskedLabel: string;
  rowActions: (record: AuditLogListItem) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions?: RowActionItem[];
  };
}

export const AuditLogCardList = ({
  items,
  actionLabel,
  entityLabel,
  maskedLabel,
  rowActions,
}: AuditLogCardListProps) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {items.map((item) => {
      const actions = rowActions(item);
      return (
        <div
          key={auditLogRowId(item)}
          tabIndex={0}
          onClick={actions.onEdit}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              actions.onEdit();
            }
          }}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary cursor-pointer rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-muted-foreground text-xs tabular-nums">
                {formatDisplayDateTime(item.createdAt)}
              </p>
              <h3 className="text-foreground text-base font-bold">
                {item.creatorName?.trim() || maskedLabel}
              </h3>
              <p className="text-foreground text-sm font-semibold">
                {entityLabel(item.entityTable)}{" "}
                <span className="text-primary font-mono text-xs">#{item.entityId}</span>
              </p>
              <TruncatedText
                text={summarizeModifiedFields(item.modifiedFields ?? [])}
                className="text-muted-foreground text-xs"
                lines={2}
              />
            </div>
            <div
              className="flex shrink-0 items-center gap-1"
              onClick={(event) => event.stopPropagation()}
            >
              <StatusBadge tone={auditActionTone(item.action)} className="whitespace-nowrap">
                {actionLabel(item.action)}
              </StatusBadge>
              <RowActionsMenu {...actions} />
            </div>
          </div>
        </div>
      );
    })}
  </div>
);
