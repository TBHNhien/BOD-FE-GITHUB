"use client";

import { useTranslations } from "next-intl";
import { ComboChart, EmptyState, SectionCard } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { ExecutivePortfolioData } from "../../types/dashboard.type";
import { SeriesLegend } from "./chart-parts";

const BILLION = 1_000_000_000;

interface SaasArrCardProps {
  products: ExecutivePortfolioData["saasProducts"];
}

/** THẬT: ARR từng sản phẩm từ `/dashboard/executive/portfolio`; MRR = ARR / 12 (ước tính ở FE). */
export const SaasArrCard = ({ products }: SaasArrCardProps) => {
  const t = useTranslations("overview.executive.saas");
  const totalArr = products.reduce((sum, product) => sum + product.arr, 0);

  return (
    <SectionCard title={t("title")} subtitle={t("subtitle")} viewAllHref={PATHS.PRODUCTS.ROOT}>
      {products.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <div className="space-y-4">
          <dl className="border-border divide-border grid grid-cols-2 divide-x border-y py-3">
            <div className="pr-4">
              <dt className="text-muted-foreground text-xs font-medium">{t("arrTotal")}</dt>
              <dd className="text-foreground text-lg font-semibold tracking-tight tabular-nums">
                {formatVndCurrency(totalArr)}
              </dd>
            </div>
            <div className="pl-4">
              <dt className="text-muted-foreground text-xs font-medium">{t("mrrTotal")}</dt>
              <dd className="text-foreground text-lg font-semibold tracking-tight tabular-nums">
                {formatVndCurrency(totalArr / 12)}
              </dd>
            </div>
          </dl>
          <ComboChart
            ariaLabel={t("title")}
            labels={products.map((product) => product.code)}
            bars={[
              {
                label: t("arr"),
                color: "var(--chart-1)",
                values: products.map((product) => product.arr / BILLION),
              },
            ]}
          />
          <SeriesLegend items={[{ label: t("arr"), color: "var(--chart-1)" }]} />
        </div>
      )}
    </SectionCard>
  );
};
