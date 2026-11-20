"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { PATHS } from "@/shared/config/paths";
import type { AiProductUsageRow } from "../types/ai-usage.type";
import { formatUsd, formatWholePercent } from "../utils/ai-usage.format";

interface ProductCostRankingProps {
  products: AiProductUsageRow[];
  totalCost: number;
}

export const ProductCostRanking = ({ products, totalCost }: ProductCostRankingProps) => {
  const t = useTranslations("ai.overview.ranking");
  const maxCost = Math.max(1, ...products.map((product) => product.cost));

  return (
    <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
      <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
      <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>

      <ul className="divide-border/70 border-border mt-4 divide-y border-t">
        {products.map((product) => {
          const hasUsage = product.budgetStatus !== "unused";
          return (
            <li key={product.productId}>
              <Link
                href={PATHS.AI.PRODUCT_DETAIL(product.productId)}
                className="group hover:bg-muted/40 focus-visible:bg-muted/50 -mx-2 grid grid-cols-[minmax(7rem,9rem)_1fr_4.5rem_3rem] items-center gap-3 rounded-lg px-2 py-2.5 text-sm tabular-nums outline-none"
              >
                <span className="text-foreground group-hover:text-primary font-semibold">
                  {product.name}
                </span>
                <span className="bg-muted h-2 overflow-hidden rounded-full">
                  <span
                    className="bg-chart-1 block h-full rounded-full"
                    style={{ width: `${(product.cost / maxCost) * 100}%` }}
                  />
                </span>
                <span className="text-foreground text-right font-semibold">
                  {hasUsage ? formatUsd(product.cost) : "—"}
                </span>
                <span className="text-muted-foreground text-right text-xs">
                  {hasUsage && totalCost > 0
                    ? formatWholePercent((product.cost / totalCost) * 100)
                    : ""}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
