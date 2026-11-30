"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  EmptyState,
  ProgressBar,
  StatusBadge,
  TruncatedText,
  type ProgressTone,
  type StatusTone,
} from "@/shared/components";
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

const PROGRESS_TONE_MAP: Record<ProjectScheduleStatus, ProgressTone> = {
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
  NOT_ASSESSED: "info",
};

interface PriorityPortfolioCardProps {
  summary: ExecutivePortfolioData["summary"];
  projects: ExecutivePortfolioData["projects"];
}

/** Danh mục ưu tiên: wrapper không viền, mỗi dự án là item card (Item-First). */
export const PriorityPortfolioCard = ({ summary, projects }: PriorityPortfolioCardProps) => {
  const t = useTranslations("dashboard.portfolio");
  const tSchedule = useTranslations("projects.schedule");

  return (
    <section>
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
            <span className="text-destructive text-sm font-bold tabular-nums">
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
        <ul className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {projects.map((item) => (
            <li key={item.id}>
              <Link
                href={PATHS.PROJECTS.DETAIL(item.id)}
                className="border-border bg-card hover:border-primary/35 focus-visible:ring-ring/50 block rounded-2xl border p-5 shadow-2xs transition-colors outline-none focus-visible:ring-[3px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <TruncatedText
                      text={item.name}
                      className="text-foreground text-sm font-semibold"
                    />
                    <TruncatedText
                      text={item.industryName}
                      className="text-muted-foreground text-xs"
                    />
                  </div>
                  <StatusBadge tone={SCHEDULE_TONE_MAP[item.scheduleStatus]}>
                    {tSchedule(item.scheduleStatus)}
                  </StatusBadge>
                </div>

                <p className="text-foreground mt-3 text-lg font-bold tracking-tight tabular-nums">
                  {formatVndCurrency(item.contractRevenue)}
                </p>

                <div className="mt-3 flex items-center gap-2.5">
                  <ProgressBar
                    value={item.progressPercent}
                    tone={PROGRESS_TONE_MAP[item.scheduleStatus]}
                    ariaLabel={`${item.name} ${item.progressPercent}%`}
                    className="h-1.5"
                  />
                  <span className="text-muted-foreground text-xs font-medium tabular-nums">
                    {item.progressPercent}%
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
