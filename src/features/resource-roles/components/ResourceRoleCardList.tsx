"use client";

import { FolderKanban } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
} from "@/shared/components";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ResourceRole } from "../types/resource-role.type";

interface ResourceRoleCardListProps {
  items: ResourceRole[];
  rowActions: (record: ResourceRole) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
  onOpenDetail: (record: ResourceRole) => void;
}

/** Item-First List: mỗi vai trò là 1 thẻ, số chính = chi phí mặc định / thành viên. */
export const ResourceRoleCardList = ({
  items,
  rowActions,
  onOpenDetail,
}: ResourceRoleCardListProps) => {
  const t = useTranslations("resourceRoles");

  return (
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
              <div className="min-w-0 space-y-1">
                <h3 className="text-foreground text-base leading-snug font-bold">{role.name}</h3>
                <p className="text-muted-foreground font-mono text-xs">{role.code}</p>
              </div>
              <div
                className="flex shrink-0 items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <StatusBadge
                  tone={role.isActive ? "success" : "neutral"}
                  className="whitespace-nowrap"
                >
                  {role.isActive ? t("status.active") : t("status.inactive")}
                </StatusBadge>
                <RowActionsMenu {...actions} />
              </div>
            </div>

            <div>
              <p className="text-muted-foreground text-xs">{t("fields.defaultUnitCost")}</p>
              <p className="text-foreground text-2xl font-bold tracking-tight tabular-nums">
                {formatVndCurrency(role.defaultUnitCost)}
              </p>
            </div>

            <div className="border-border mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t pt-3 text-xs">
              <span className="text-muted-foreground inline-flex items-center gap-1.5">
                <FolderKanban aria-hidden className="text-primary size-3.5 shrink-0" />
                {t("assignedProjects", { count: formatNumber(role.assignedProjectCount) })}
              </span>
              <span className="text-muted-foreground tabular-nums">
                {t("sortOrderLabel", { value: formatNumber(role.sortOrder) })}
              </span>
            </div>
            {Boolean(role.description) && (
              <TruncatedText
                text={role.description!}
                lines={2}
                className="text-muted-foreground text-xs"
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
