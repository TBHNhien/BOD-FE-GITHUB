"use client";

import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
} from "@/shared/components";
import { formatVndCompact } from "@/shared/utils/format.utils";
import type { SaasCategoryRecord } from "../types/saas-category.type";
import { tm } from "@/shared/utils/message.utils";

interface SaasCategoryCardListProps {
  items: readonly SaasCategoryRecord[];
  statusLabel: (isActive: boolean) => string;
  sortLabel: (order: number) => string;
  billingCycleLabel: (cycle: SaasCategoryRecord["billingCycle"]) => string;
  freeLabel: string;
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
  freeLabel,
  rowActions,
  onOpenDetail,
}: SaasCategoryCardListProps) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {items.map((category) => {
      const actions = rowActions(category);
      const isFree = category.price === 0;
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
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary @container flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start gap-3">
            {/* Thẻ hẹp: nhãn xuống dưới tên gói để tên không bị ép. */}
            <div className="flex min-w-0 flex-1 flex-col items-start gap-2 @min-[28rem]:flex-row @min-[28rem]:items-center @min-[28rem]:justify-between">
              <h3 className="text-foreground min-w-0 text-base leading-snug font-bold">
                {category.name}
              </h3>
              <div className="flex flex-wrap items-center gap-1.5 @min-[28rem]:justify-end">
                {Boolean(category.productName) && (
                  <StatusBadge tone="info">{category.productName}</StatusBadge>
                )}
                <StatusBadge
                  tone={category.isActive ? "success" : "neutral"}
                  className="whitespace-nowrap"
                >
                  {statusLabel(category.isActive)}
                </StatusBadge>
              </div>
            </div>
            <div className="shrink-0" onClick={(event) => event.stopPropagation()}>
              <RowActionsMenu {...actions} />
            </div>
          </div>
          <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
            <span className="text-foreground font-semibold">
              {category.price == null
                ? formatVndCompact(0)
                : isFree
                  ? freeLabel
                  : `${formatVndCompact(category.price)} / ${billingCycleLabel(category.billingCycle).toLowerCase()}`}
            </span>
            {!isFree &&
              category.billingCycle !== "MONTHLY" &&
              category.monthlyEquivalentPrice != null && (
                <span>
                  ≈ {formatVndCompact(category.monthlyEquivalentPrice)}
                  {tm("labels.saasCategories.month")}
                </span>
              )}
            <span>{sortLabel(category.sortOrder)}</span>
          </div>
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
