"use client";

import Link from "next/link";
import dayjs from "dayjs";
import { ArrowRight, FolderKanban } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  EmptyState,
  ProgressBar,
  StatusBadge,
  TitlePill,
  TruncatedText,
} from "@/shared/components";
import type { ProgressTone, StatusTone } from "@/shared/components";
import { usePermissions } from "@/shared/auth/use-permissions";
import { PATHS } from "@/shared/config/paths";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ProjectScheduleStatus } from "@/features/projects";
import type { ExecutivePortfolioData } from "../../types/dashboard.type";

const MAX_ITEMS = 5;

const BADGE_TONE: Record<ProjectScheduleStatus, StatusTone> = {
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
  NOT_ASSESSED: "neutral",
};

const BAR_TONE: Record<ProjectScheduleStatus, ProgressTone> = {
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
  NOT_ASSESSED: "info",
};

interface GeneralKeyProjectsProps {
  projects: ExecutivePortfolioData["projects"];
  totalCount: number;
}

/** Item-First: top 5 dự án theo giá trị hợp đồng (dữ liệu thật từ `/dashboard/executive/portfolio`). */
export const GeneralKeyProjects = ({ projects, totalCount }: GeneralKeyProjectsProps) => {
  const t = useTranslations("overview.general.keyProjects");
  const tSchedule = useTranslations("projects.schedule");
  const { can } = usePermissions();
  const canReadDetail = can("Project.Read");

  const top = [...projects]
    .sort((a, b) => b.contractRevenue - a.contractRevenue)
    .slice(0, MAX_ITEMS);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TitlePill>
          {t("title")} ({formatNumber(totalCount)})
        </TitlePill>
        <Link
          href={PATHS.PROJECTS.ROOT}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
        >
          {t("viewAll")}
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {top.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {top.map((project, index) => (
            <article
              key={project.id}
              className="border-border bg-card rounded-2xl border p-5 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="bg-brand-soft text-primary flex size-9 shrink-0 items-center justify-center rounded-full">
                  <FolderKanban className="size-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-muted-foreground text-xs font-semibold tabular-nums">
                    #{index + 1}
                  </p>
                  {canReadDetail ? (
                    <Link
                      href={PATHS.PROJECTS.DETAIL(project.id)}
                      className="text-foreground hover:text-primary block text-base font-bold tracking-tight"
                    >
                      {project.name}
                    </Link>
                  ) : (
                    <p className="text-foreground text-base font-bold tracking-tight">
                      {project.name}
                    </p>
                  )}
                  <TruncatedText
                    text={project.industryName}
                    lines={1}
                    className="text-muted-foreground text-xs"
                  />
                  <p className="text-muted-foreground text-xs tabular-nums">
                    {t("startDate", { date: dayjs(project.startDate).format("DD/MM/YYYY") })}
                  </p>
                </div>
                <StatusBadge tone={BADGE_TONE[project.scheduleStatus]}>
                  {tSchedule(project.scheduleStatus)}
                </StatusBadge>
              </div>

              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-muted-foreground text-xs">{t("contract")}</p>
                  <p className="text-foreground text-2xl font-bold tracking-tight tabular-nums">
                    {formatVndCurrency(project.contractRevenue)}
                  </p>
                </div>
                <span className="text-muted-foreground text-xs font-semibold tabular-nums">
                  {project.progressPercent}%
                </span>
              </div>
              <ProgressBar
                value={project.progressPercent}
                tone={BAR_TONE[project.scheduleStatus]}
                className="mt-2"
                ariaLabel={t("progress")}
              />
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
