"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { PATHS } from "@/shared/config/paths";
import { formatNumber } from "@/shared/utils/format.utils";
import type { AiProductUsageRow } from "../types/ai-usage.type";
import { formatUsd, formatWholePercent } from "../utils/ai-usage.format";
import { BudgetStatusBadge } from "./AiBadges";
import { BudgetMeter } from "./BudgetMeter";

/** Thẻ xếp dọc chỉ dành cho mobile (< 768px). */
export const ProductUsageMobileCards = ({ items }: { items: AiProductUsageRow[] }) => {
  const t = useTranslations("ai.products.columns");

  return (
    <div className="space-y-3 md:hidden">
      {items.map((item) => (
        <Link
          key={item.productId}
          href={PATHS.AI.PRODUCT_DETAIL(item.productId)}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary block rounded-2xl border p-4 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-foreground text-base font-bold">{item.name}</h3>
              <p className="text-muted-foreground text-xs">{item.description}</p>
            </div>
            <BudgetStatusBadge status={item.budgetStatus} />
          </div>
          <div className="border-border mt-3 grid grid-cols-2 gap-3 border-t pt-3 text-xs tabular-nums">
            <div>
              <p className="text-muted-foreground">{t("cost")}</p>
              <p className="text-foreground text-base font-bold">{formatUsd(item.cost)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{t("requests")}</p>
              <p className="text-foreground text-base font-bold">{formatNumber(item.requests)}</p>
            </div>
          </div>
          {item.budgetUsedPercent !== null && (
            <div className="mt-3 space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">{t("monthBudget")}</span>
                <span className="text-foreground font-semibold">
                  {formatWholePercent(item.budgetUsedPercent)}
                </span>
              </div>
              <BudgetMeter percent={item.budgetUsedPercent} label={t("monthBudget")} />
            </div>
          )}
        </Link>
      ))}
    </div>
  );
};
