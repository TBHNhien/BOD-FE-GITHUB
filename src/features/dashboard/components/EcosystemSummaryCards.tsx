"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatBillionVnd, formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { DashboardOverviewData } from "../types/dashboard.type";

interface EcosystemSummaryCardsProps {
  products: DashboardOverviewData["productPerformance"];
  agentPerf: DashboardOverviewData["agentPerformance"];
  partners: DashboardOverviewData["featuredPartners"];
}

const PRODUCT_BAR_COLORS = ["bg-brand", "bg-warning", "bg-primary"] as const;

export const EcosystemSummaryCards = ({
  products,
  agentPerf,
  partners,
}: EcosystemSummaryCardsProps) => {
  const tProd = useTranslations("dashboard.productPerf");
  const tAgent = useTranslations("dashboard.agentLive");
  const tPartner = useTranslations("dashboard.topPartners");

  return (
    <>
      <div className="flex flex-col gap-4 xl:col-span-3">
        <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-foreground text-base font-bold">{tProd("title")}</h2>
              <p className="text-muted-foreground mt-0.5 text-xs">{tProd("subtitle")}</p>
            </div>
            <div className="bg-brand-soft text-brand flex size-8 items-center justify-center rounded-lg">
              <Package className="size-4" />
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            {products.map((prd, idx) => (
              <div key={prd.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-7 w-1 rounded-full ${PRODUCT_BAR_COLORS[idx % PRODUCT_BAR_COLORS.length]}`}
                  />
                  <div>
                    <Link
                      href={PATHS.PRODUCTS.ROOT}
                      className="text-foreground hover:text-primary text-sm font-semibold"
                    >
                      {prd.name}
                    </Link>
                    <p className="text-muted-foreground text-[11px]">
                      {tProd("customersCount", { count: prd.customers })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-foreground text-sm font-bold">
                    {formatBillionVnd(prd.arrBillion)}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-600">
                    +{prd.growthPercent}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-border bg-card flex-1 rounded-2xl border p-5 shadow-2xs">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-foreground text-base font-bold">{tAgent("title")}</h2>
              <p className="text-muted-foreground mt-0.5 text-xs">{tAgent("subtitle")}</p>
            </div>
            <StatusBadge tone="success" dot className="text-[10px] font-bold">
              LIVE
            </StatusBadge>
          </div>

          <div className="mt-4 grid grid-cols-2 items-center gap-3">
            <div>
              <p className="text-primary text-3xl font-extrabold">
                {formatDecimal(agentPerf.completionRate)}%
              </p>
              <p className="text-muted-foreground mt-0.5 text-[11px]">{tAgent("completionRate")}</p>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{tAgent("running")}</span>
                <span className="text-foreground font-bold">{agentPerf.running}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{tAgent("training")}</span>
                <span className="text-foreground font-bold">{agentPerf.training}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{tAgent("needsAttention")}</span>
                <span className="text-brand font-bold">{agentPerf.needsAttention}</span>
              </div>
            </div>
          </div>

          <div className="border-border mt-4 flex items-center justify-between border-t pt-3 text-[11px]">
            <span className="text-muted-foreground">
              {tAgent("tasksProcessed", {
                count: formatNumber(agentPerf.tasksProcessed),
              })}
            </span>
            <span className="text-primary font-semibold">
              {tAgent("hoursSaved", { hours: formatNumber(agentPerf.hoursSaved) })}
            </span>
          </div>
        </div>
      </div>

      <div className="border-border bg-card flex flex-col justify-between rounded-2xl border p-5 shadow-2xs xl:col-span-3">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-foreground text-base font-bold">{tPartner("title")}</h2>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {tPartner("subtitle", { count: partners.totalPartners })}
              </p>
            </div>
            <Link
              href={PATHS.PARTNERS.ROOT}
              className="text-primary text-xs font-semibold hover:underline"
            >
              {tPartner("manage")}
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {partners.items.map((ptn) => (
              <div
                key={ptn.id}
                className="border-border/60 flex items-center justify-between gap-2 rounded-xl border p-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="bg-muted text-primary flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold">
                    {ptn.shortTag}
                  </div>
                  <div>
                    <p className="text-foreground text-xs font-semibold">{ptn.name}</p>
                    <p className="text-muted-foreground text-[11px]">{ptn.tier}</p>
                  </div>
                </div>
                <span className="bg-muted text-foreground rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                  {tPartner("projectsCount", { count: ptn.connectedProjects })}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-[11px]">{tPartner("coverageTitle")}</p>
              <p className="text-foreground mt-0.5 text-xs font-bold">
                {tPartner("coverageIndustries", {
                  current: partners.coveredIndustries,
                  total: partners.targetIndustries,
                })}
              </p>
            </div>
            <span className="text-primary text-base font-extrabold">
              {partners.coveragePercent}%
            </span>
          </div>

          <svg viewBox="0 0 100 6" className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full">
            <rect
              width="100"
              height="6"
              rx="3"
              className="fill-emerald-200/70 dark:fill-emerald-950"
            />
            <rect width={partners.coveragePercent} height="6" rx="3" className="fill-primary" />
          </svg>
          <p className="text-muted-foreground mt-1.5 text-[11px]">{tPartner("coverageGrowth")}</p>
        </div>
      </div>
    </>
  );
};
