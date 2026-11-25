"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { EmptyState, StatusBadge, type StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { ProjectScheduleStatus } from "@/features/projects";
import type { ExecutivePortfolioData } from "../types/dashboard.type";

const SCHEDULE_TONE_MAP: Record<ProjectScheduleStatus, StatusTone> = {
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
  NOT_ASSESSED: "neutral",
};

const progressFill = (schedule: ProjectScheduleStatus, gradientId: string): string => {
  if (schedule === "AT_RISK") return "var(--warning)";
  if (schedule === "DELAYED") return "var(--destructive)";
  if (schedule === "NOT_ASSESSED") return "var(--muted-foreground)";
  return `url(#${gradientId})`;
};

interface PriorityPortfolioCardProps {
  summary: ExecutivePortfolioData["summary"];
  projects: ExecutivePortfolioData["projects"];
}

export const PriorityPortfolioCard = ({ summary, projects }: PriorityPortfolioCardProps) => {
  const router = useRouter();
  const t = useTranslations("dashboard.portfolio");
  const tSchedule = useTranslations("projects.schedule");

  return (
    <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
          <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <div className="flex items-baseline gap-1.5">
            <span className="text-muted-foreground">{t("totalPipeline")}:</span>
            <span className="text-foreground text-sm font-bold tabular-nums">
              {formatVndCurrency(summary.totalPipelineRevenue)}
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-muted-foreground">{t("acceptedValue")}:</span>
            <span className="text-foreground/85 text-sm font-semibold tabular-nums">
              {formatVndCurrency(summary.acceptedRevenue)}
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-muted-foreground">{t("risksPending")}:</span>
            <span className="text-sm font-bold text-[#d84f20] tabular-nums dark:text-[#ff7849]">
              {String(summary.highRiskCount).padStart(2, "0")}
            </span>
          </div>

          <Link
            href={PATHS.PROJECTS.ROOT}
            className="border-border hover:border-primary/35 hover:text-primary text-foreground inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors"
          >
            {t("viewAll", { count: summary.totalProjectCount })}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="mt-4">
          <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-border text-muted-foreground border-b text-xs font-semibold tracking-wider uppercase">
                <th className="pb-3">{t("colProject")}</th>
                <th className="pb-3">{t("colValue")}</th>
                <th className="pb-3">{t("colProgress")}</th>
                <th className="pb-3 text-right">{t("colStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-border/70 divide-y">
              {projects.map((item) => (
                <tr
                  key={item.id}
                  tabIndex={0}
                  onClick={() => router.push(PATHS.PROJECTS.DETAIL(item.id))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      router.push(PATHS.PROJECTS.DETAIL(item.id));
                    }
                  }}
                  className="hover:bg-muted/45 focus-visible:bg-muted/55 cursor-pointer transition-colors outline-none"
                >
                  <td className="py-3.5 pr-4">
                    <div className="text-foreground font-semibold">{item.name}</div>
                    <div className="text-muted-foreground text-xs">{item.industryName}</div>
                  </td>
                  <td className="text-foreground py-3.5 pr-4 font-semibold tabular-nums">
                    {formatVndCurrency(item.contractRevenue)}
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2.5">
                      <svg viewBox="0 0 100 6" className="h-1.5 w-28 overflow-hidden rounded-full">
                        <defs>
                          <linearGradient
                            id={`portfolioProg-${item.id}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="var(--primary)" />
                            <stop offset="100%" stopColor="#3cc089" />
                          </linearGradient>
                        </defs>
                        <rect width="100" height="6" rx="3" className="fill-muted" />
                        <rect
                          width={Math.min(100, Math.max(0, item.progressPercent))}
                          height="6"
                          rx="3"
                          fill={progressFill(item.scheduleStatus, `portfolioProg-${item.id}`)}
                        />
                      </svg>
                      <span className="text-muted-foreground text-xs font-medium tabular-nums">
                        {item.progressPercent}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 text-right">
                    <StatusBadge tone={SCHEDULE_TONE_MAP[item.scheduleStatus]}>
                      {tSchedule(item.scheduleStatus)}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
