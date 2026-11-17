"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, type StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { DashboardOverviewData, PriorityProjectSummary } from "../types/dashboard.type";

const STATUS_TONE_MAP: Record<PriorityProjectSummary["status"], StatusTone> = {
  on_track: "success",
  watching: "warning",
  almost_done: "info",
  completed: "neutral",
};

interface PriorityPortfolioCardProps {
  portfolio: DashboardOverviewData["priorityProjects"];
}

export const PriorityPortfolioCard = ({ portfolio }: PriorityPortfolioCardProps) => {
  const router = useRouter();
  const t = useTranslations("dashboard.portfolio");
  const tStatus = useTranslations("projects.status");

  return (
    <div className="border-border bg-card flex flex-col justify-between rounded-2xl border p-5 shadow-2xs xl:col-span-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-foreground text-base font-bold">{t("title")}</h2>
            <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
          </div>
          <Link
            href={PATHS.PROJECTS.ROOT}
            className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold transition-colors"
          >
            {t("viewAll", { count: portfolio.totalCount })}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead>
              <tr className="border-border text-muted-foreground border-b text-[11px] font-semibold tracking-wider uppercase">
                <th className="pb-2.5">{t("colProject")}</th>
                <th className="pb-2.5">{t("colValue")}</th>
                <th className="pb-2.5">{t("colProgress")}</th>
                <th className="pb-2.5 text-right">{t("colStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-border/70 divide-y">
              {portfolio.items.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => router.push(PATHS.PROJECTS.DETAIL(item.id))}
                  className="hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  <td className="py-3 pr-3">
                    <div className="text-foreground font-semibold">{item.name}</div>
                    <div className="text-muted-foreground text-xs">{item.businessUnit}</div>
                  </td>
                  <td className="text-foreground py-3 pr-3 font-semibold">
                    {formatBillionVnd(item.valueBillion)}
                  </td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      <svg viewBox="0 0 100 6" className="h-1.5 w-20 overflow-hidden rounded-full">
                        <rect width="100" height="6" rx="3" className="fill-muted" />
                        <rect
                          width={Math.min(100, Math.max(0, item.progress))}
                          height="6"
                          rx="3"
                          className={item.status === "watching" ? "fill-warning" : "fill-primary"}
                        />
                      </svg>
                      <span className="text-muted-foreground text-xs font-medium">
                        {item.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <StatusBadge tone={STATUS_TONE_MAP[item.status]}>
                      {tStatus(item.status)}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-muted/40 mt-4 grid grid-cols-3 gap-3 rounded-xl p-3.5">
        <div>
          <p className="text-muted-foreground text-[11px]">{t("totalPipeline")}</p>
          <p className="text-foreground mt-0.5 text-base font-extrabold">
            {formatBillionVnd(portfolio.pipelineBillion)}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground text-[11px]">{t("acceptedValue")}</p>
          <p className="text-foreground mt-0.5 text-base font-extrabold">
            {formatBillionVnd(portfolio.acceptedBillion)}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground text-[11px]">{t("risksPending")}</p>
          <p className="text-brand mt-0.5 text-base font-extrabold">
            {String(portfolio.pendingRisks).padStart(2, "0")}
          </p>
        </div>
      </div>
    </div>
  );
};
