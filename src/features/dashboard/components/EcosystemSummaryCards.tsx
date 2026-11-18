"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

const PRODUCT_BAR_COLORS = ["bg-[#ff7849]", "bg-[#f4b942]", "bg-[#169b62]"] as const;
const PARTNER_AVATAR_COLORS = ["bg-[#0c8253]", "bg-[#4285f4]", "bg-[#d8212a]"] as const;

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
      <section className="border-border bg-card flex flex-col justify-between rounded-2xl border p-6 shadow-2xs">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-foreground text-base font-bold tracking-tight">
                {tProd("title")}
              </h2>
              <p className="text-muted-foreground mt-0.5 text-xs">{tProd("subtitle")}</p>
            </div>
            <Link
              href={PATHS.PRODUCTS.ROOT}
              aria-label={tProd("title")}
              className="text-muted-foreground hover:text-primary inline-flex size-8 items-center justify-center rounded-full transition-colors"
            >
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="divide-border/70 mt-4 divide-y">
            {products.map((prd, idx) => (
              <div
                key={prd.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-7 w-1 rounded-full ${PRODUCT_BAR_COLORS[idx % PRODUCT_BAR_COLORS.length]}`}
                  />
                  <div>
                    <Link
                      href={PATHS.PRODUCTS.ROOT}
                      className="text-foreground hover:text-primary text-sm font-semibold transition-colors"
                    >
                      {prd.name}
                    </Link>
                    <p className="text-muted-foreground text-xs tabular-nums">
                      {tProd("customersCount", { count: prd.customers })}
                    </p>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-foreground text-base font-bold">
                    {formatBillionVnd(prd.arrBillion)}
                  </p>
                  <p className="text-success text-xs font-medium">+{prd.growthPercent}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-border bg-card flex flex-col justify-between rounded-2xl border p-6 shadow-2xs">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-foreground text-base font-bold tracking-tight">
                {tAgent("title")}
              </h2>
              <p className="text-muted-foreground mt-0.5 text-xs">{tAgent("subtitle")}</p>
            </div>
            <StatusBadge tone="success" dot className="text-xs font-bold">
              LIVE
            </StatusBadge>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-primary text-3xl font-extrabold tracking-[-0.03em] tabular-nums">
                {formatDecimal(agentPerf.completionRate)}%
              </p>
              <p className="text-muted-foreground mt-1 text-xs">{tAgent("completionRate")}</p>
            </div>

            <div className="min-w-[140px] space-y-2 text-xs tabular-nums">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">{tAgent("running")}</span>
                <span className="text-foreground font-semibold">{agentPerf.running}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">{tAgent("training")}</span>
                <span className="text-foreground/80 font-medium">{agentPerf.training}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">{tAgent("needsAttention")}</span>
                <span className="font-bold text-[#d84f20] dark:text-[#ff7849]">
                  {agentPerf.needsAttention}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-border mt-5 flex items-center justify-between border-t pt-3.5 text-xs tabular-nums">
          <span className="text-muted-foreground">
            {tAgent("tasksProcessed", {
              count: formatNumber(agentPerf.tasksProcessed),
            })}
          </span>
          <span className="text-success font-semibold">
            {tAgent("hoursSaved", { hours: formatNumber(agentPerf.hoursSaved) })}
          </span>
        </div>
      </section>

      <section className="border-border bg-card flex flex-col justify-between rounded-2xl border p-6 shadow-2xs">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-foreground text-base font-bold tracking-tight">
                {tPartner("title")}
              </h2>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {tPartner("subtitle", { count: partners.totalPartners })}
              </p>
            </div>
            <Link
              href={PATHS.PARTNERS.ROOT}
              className="text-primary hover:text-primary/80 text-xs font-semibold transition-colors"
            >
              {tPartner("manage")}
            </Link>
          </div>

          <div className="divide-border/70 mt-4 divide-y">
            {partners.items.map((ptn, idx) => (
              <div
                key={ptn.id}
                className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white ${PARTNER_AVATAR_COLORS[idx % PARTNER_AVATAR_COLORS.length]}`}
                  >
                    {ptn.shortTag}
                  </div>
                  <div>
                    <p className="text-foreground text-xs font-semibold">{ptn.name}</p>
                    <p className="text-muted-foreground text-xs">{ptn.tier}</p>
                  </div>
                </div>
                <span className="text-muted-foreground text-xs font-medium tabular-nums">
                  {tPartner("projectsCount", { count: ptn.connectedProjects })}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-border mt-4 border-t pt-3.5">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-xs">
              {tPartner("coverageTitle")} ({partners.coveredIndustries}/{partners.targetIndustries})
            </span>
            <span className="text-foreground text-sm font-bold tabular-nums">
              {partners.coveragePercent}%
            </span>
          </div>

          <svg viewBox="0 0 100 6" className="mt-2 h-1.5 w-full overflow-hidden rounded-full">
            <defs>
              <linearGradient id="ecosystemBarGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="#3cc089" />
              </linearGradient>
            </defs>
            <rect width="100" height="6" rx="3" className="fill-muted" />
            <rect
              width={partners.coveragePercent}
              height="6"
              rx="3"
              fill="url(#ecosystemBarGradient)"
            />
          </svg>
        </div>
      </section>
    </>
  );
};
