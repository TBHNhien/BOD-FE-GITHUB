"use client";

import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { SaasCategoryRecord } from "../types/saas-category.type";

interface SaasCategoryCardListProps {
  items: readonly SaasCategoryRecord[];
  statusLabel: (isActive: boolean) => string;
  sortLabel: (order: number) => string;
  billingCycleLabel: (cycle: SaasCategoryRecord["billingCycle"]) => string;
  comboLabel: string;
  productsLabel: (count: number) => string;
  rowActions: (record: SaasCategoryRecord) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
  onOpenDetail: (record: SaasCategoryRecord) => void;
}

export const SaasCategoryCardList = ({
  items,
  statusLabel,
  sortLabel,
  billingCycleLabel,
  comboLabel,
  productsLabel,
  rowActions,
  onOpenDetail,
}: SaasCategoryCardListProps) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {items.map((category) => {
      const actions = rowActions(category);
      const productCount = category.products?.length ?? 0;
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
              <h3 className="text-foreground text-base leading-snug font-bold">{category.name}</h3>
              <p className="text-muted-foreground text-xs">{category.code}</p>
            </div>
            <div
              className="flex shrink-0 items-center gap-1"
              onClick={(event) => event.stopPropagation()}
            >
              {category.isCombo && (
                <StatusBadge tone="info" className="whitespace-nowrap">
                  {comboLabel}
                </StatusBadge>
              )}
              <StatusBadge
                tone={category.isActive ? "success" : "neutral"}
                className="whitespace-nowrap"
              >
                {statusLabel(category.isActive)}
              </StatusBadge>
              <RowActionsMenu {...actions} />
            </div>
          </div>
          <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
            <span className="text-foreground font-semibold">
              {category.price == null ? "—" : formatVndCurrency(category.price)}
            </span>
            <span>{billingCycleLabel(category.billingCycle)}</span>
            {category.monthlyEquivalentPrice != null && (
              <span>≈ {formatVndCurrency(category.monthlyEquivalentPrice)}/tháng</span>
            )}
            <span>{sortLabel(category.sortOrder)}</span>
            <span>{productsLabel(productCount)}</span>
          </div>
          {productCount > 0 && (
            <p className="text-muted-foreground text-xs">
              {category.products.map((product) => product.productName).join(" · ")}
            </p>
          )}
          {Boolean(category.description) && (
            <TruncatedText
              text={category.description!}
              lines={2}
              className="text-muted-foreground border-border mt-auto border-t pt-3 text-xs"
            />
          )}
        </div>
      );
    })}
  </div>
);
