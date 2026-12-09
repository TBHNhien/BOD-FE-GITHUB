"use client";

import { useTranslations } from "next-intl";
import { AppTooltip } from "@/shared/components";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type {
  ProductIndustryBreakdownItem,
  ProductStatusBreakdownItem,
} from "../../types/product-analytics.type";
import { getChartColor, normalizeProductStatus } from "../../utils/product-analytics.utils";

interface ProductBreakdownGridProps {
  industryBreakdown: readonly ProductIndustryBreakdownItem[];
  statusBreakdown: readonly ProductStatusBreakdownItem[];
}

export const ProductBreakdownGrid = ({
  industryBreakdown,
  statusBreakdown,
}: ProductBreakdownGridProps) => {
  const t = useTranslations("products.analytics.breakdowns");
  const tStatus = useTranslations("products.status");

  const maxIndustryProducts = Math.max(1, ...industryBreakdown.map((item) => item.productCount));
  const maxStatusProducts = Math.max(1, ...statusBreakdown.map((item) => item.productCount));

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <section className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
          {t("industryTitle")}
        </h3>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("industrySubtitle")}</p>

        {industryBreakdown.length === 0 ? (
          <p className="text-muted-foreground mt-4 text-sm">{t("empty")}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {industryBreakdown.map((item, index) => {
              const width = Math.max(6, (item.productCount / maxIndustryProducts) * 100);
              return (
                <AppTooltip
                  key={item.industryId}
                  content={
                    <div className="space-y-1 tabular-nums">
                      <p className="font-semibold">{item.industryName}</p>
                      <p className="text-muted-foreground">
                        {t("productCount", { count: formatNumber(item.productCount) })}
                      </p>
                      <p>{formatVndCurrency(item.contractRevenue)}</p>
                    </div>
                  }
                >
                  <li className="hover:bg-accent/40 space-y-1.5 rounded-xl px-2.5 py-2 transition-colors">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-foreground font-semibold">{item.industryName}</span>
                      <span className="text-muted-foreground shrink-0 tabular-nums">
                        {t("productCount", { count: formatNumber(item.productCount) })}
                      </span>
                    </div>
                    <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${width}%`, backgroundColor: getChartColor(index) }}
                      />
                    </div>
                    <div className="text-muted-foreground text-xs tabular-nums">
                      {formatVndCurrency(item.contractRevenue)}
                    </div>
                  </li>
                </AppTooltip>
              );
            })}
          </ul>
        )}
      </section>

      <section className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
          {t("statusTitle")}
        </h3>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("statusSubtitle")}</p>

        {statusBreakdown.length === 0 ? (
          <p className="text-muted-foreground mt-4 text-sm">{t("empty")}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {statusBreakdown.map((item, index) => {
              const width = Math.max(6, (item.productCount / maxStatusProducts) * 100);
              const known = normalizeProductStatus(item.status);
              const label = known ? tStatus(known) : item.status;
              return (
                <li
                  key={item.status}
                  className="hover:bg-accent/40 space-y-1.5 rounded-xl px-2.5 py-2 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-foreground font-semibold">{label}</span>
                    <span className="text-muted-foreground shrink-0 tabular-nums">
                      {t("productCount", { count: formatNumber(item.productCount) })}
                    </span>
                  </div>
                  <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${width}%`, backgroundColor: getChartColor(index) }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};
