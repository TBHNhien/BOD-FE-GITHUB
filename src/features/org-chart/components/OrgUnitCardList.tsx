"use client";

import { useLocale, useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge, TruncatedText } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { OrgUnitItem } from "../types/org-chart.type";

interface OrgUnitCardListProps {
  items: readonly OrgUnitItem[];
  canUpdate: boolean;
  canDelete: boolean;
  unitIdsWithChildren?: ReadonlySet<number>;
  onOpenDetail: (record: OrgUnitItem) => void;
  onDelete: (record: OrgUnitItem) => void;
}

export const OrgUnitCardList = ({
  items,
  canUpdate,
  canDelete,
  unitIdsWithChildren,
  onOpenDetail,
  onDelete,
}: OrgUnitCardListProps) => {
  const t = useTranslations("orgChart");
  const locale = useLocale();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {items.map((unit) => {
        const label = locale.startsWith("en") && unit.nameEn ? unit.nameEn : unit.name;
        const hasChildrenHint = Boolean(unit.parentName);
        return (
          <div
            key={unit.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenDetail(unit)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenDetail(unit);
              }
            }}
            className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <h3 className="text-foreground text-base leading-snug font-bold">{label}</h3>
                <p className="text-muted-foreground font-mono text-xs">{unit.code}</p>
              </div>
              <div
                className="flex shrink-0 items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <StatusBadge
                  tone={unit.isActive ? "success" : "neutral"}
                  className="whitespace-nowrap"
                >
                  {unit.isActive ? t("status.active") : t("status.inactive")}
                </StatusBadge>
                <RowActionsMenu
                  onEdit={() => onOpenDetail(unit)}
                  readOnly={!canUpdate}
                  onDelete={
                    canDelete && !unitIdsWithChildren?.has(unit.id)
                      ? () => onDelete(unit)
                      : undefined
                  }
                />
              </div>
            </div>
            <div className="text-muted-foreground border-border mt-auto space-y-1 border-t pt-3 text-xs">
              <p>
                {t("list.headcount")}:{" "}
                <span className="text-foreground font-semibold tabular-nums">
                  {formatNumber(unit.headcount)}
                </span>
              </p>
              <TruncatedText
                text={
                  hasChildrenHint
                    ? t("list.parent", { name: unit.parentName ?? "—" })
                    : t("list.rootUnit")
                }
                lines={1}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
