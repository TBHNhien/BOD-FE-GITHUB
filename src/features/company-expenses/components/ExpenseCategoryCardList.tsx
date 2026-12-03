"use client";

import { createElement } from "react";
import { CirclePause, CirclePlay } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
} from "@/shared/components";
import { resolveExpenseCategoryColor } from "../constants/company-expense.constants";
import type { CompanyExpenseCategory } from "../types/company-expense.type";

interface ExpenseCategoryCardListProps {
  items: readonly CompanyExpenseCategory[];
  canUpdate: boolean;
  canDelete: boolean;
  onOpenDetail: (record: CompanyExpenseCategory) => void;
  onToggleActive: (record: CompanyExpenseCategory) => void;
  onDelete: (record: CompanyExpenseCategory) => void;
}

export const ExpenseCategoryCardList = ({
  items,
  canUpdate,
  canDelete,
  onOpenDetail,
  onToggleActive,
  onDelete,
}: ExpenseCategoryCardListProps) => {
  const t = useTranslations("companyExpenses.categories");

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {items.map((category) => {
        const extraActions: RowActionItem[] = canUpdate
          ? [
              {
                key: "toggle-active",
                label: category.isActive ? t("actions.deactivate") : t("actions.activate"),
                icon: createElement(category.isActive ? CirclePause : CirclePlay, {
                  className: "size-3.5",
                }),
                onSelect: () => onToggleActive(category),
              },
            ]
          : [];

        return (
          <div
            key={category.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenDetail(category)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenDetail(category);
              }
            }}
            className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{
                      background: resolveExpenseCategoryColor(category.id, category.code),
                    }}
                  />
                  <h3 className="text-foreground text-base leading-snug font-bold">
                    {category.name}
                  </h3>
                </div>
                <p className="text-muted-foreground font-mono text-xs">{category.code}</p>
              </div>
              <div
                className="flex shrink-0 items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <StatusBadge
                  tone={category.isActive ? "success" : "neutral"}
                  className="whitespace-nowrap"
                >
                  {category.isActive ? t("status.active") : t("status.inactive")}
                </StatusBadge>
                <RowActionsMenu
                  onEdit={() => onOpenDetail(category)}
                  readOnly={!canUpdate}
                  extraActions={extraActions}
                  onDelete={canDelete ? () => onDelete(category) : undefined}
                />
              </div>
            </div>
            <TruncatedText
              text={t("sortOrderLabel", { value: category.sortOrder })}
              lines={1}
              className="text-muted-foreground border-border mt-auto border-t pt-3 text-xs"
            />
          </div>
        );
      })}
    </div>
  );
};
