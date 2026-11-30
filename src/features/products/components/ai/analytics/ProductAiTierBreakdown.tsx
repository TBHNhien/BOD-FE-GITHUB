"use client";

import { useTranslations } from "next-intl";
import { EmptyState } from "@/shared/components";
import { formatDecimal } from "@/shared/utils/format.utils";
import type { ProductAiTokenTierBreakdown } from "@/features/products/types/product-ai-analytics.type";
import { formatAiMoney } from "@/features/products/utils/product-ai.format";
import { formatCompactTokens } from "@/features/products/utils/product-analytics.utils";
import { PercentBar, TIER_BG_CLASS } from "./ProductAiAnalyticsPrimitives";

interface ProductAiTierBreakdownProps {
  tiers: readonly ProductAiTokenTierBreakdown[];
  currency: string;
}

export const ProductAiTierBreakdown = ({ tiers, currency }: ProductAiTierBreakdownProps) => {
  const t = useTranslations("products.ai.analytics.tiers");

  if (tiers.length === 0) {
    return <EmptyState title={t("empty")} />;
  }

  return (
    <ul className="space-y-5">
      {tiers.map((tier) => (
        <li key={tier.tier} className="space-y-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-foreground flex items-center gap-1.5 text-sm font-semibold">
              <span className={`size-2.5 shrink-0 rounded-full ${TIER_BG_CLASS[tier.tier]}`} />
              {t(tier.tier)}
            </span>
            <span className="text-muted-foreground text-xs tabular-nums">
              {t("tokens", { value: formatCompactTokens(tier.tokens) })} ·{" "}
              {formatAiMoney(tier.cost, currency)}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="text-muted-foreground flex justify-between text-xs tabular-nums">
              <span>{t("tokenShare")}</span>
              <span>{formatDecimal(tier.tokenSharePercent)}%</span>
            </div>
            <PercentBar percent={tier.tokenSharePercent} className="bg-muted-foreground/50" />
          </div>
          <div className="space-y-1.5">
            <div className="text-muted-foreground flex justify-between text-xs tabular-nums">
              <span>{t("costShare")}</span>
              <span>{formatDecimal(tier.costSharePercent)}%</span>
            </div>
            <PercentBar percent={tier.costSharePercent} className={TIER_BG_CLASS[tier.tier]} />
          </div>
        </li>
      ))}
    </ul>
  );
};
