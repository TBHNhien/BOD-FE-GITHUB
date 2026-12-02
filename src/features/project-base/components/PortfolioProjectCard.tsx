"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coins,
  Layers,
  Sprout,
  Target,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, StatusBadge, TruncatedText, type StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatDecimal } from "@/shared/utils/format.utils";
import type { PbPortfolioProject, PbSector, PbStatus } from "../types/project-base.type";

const SECTOR_ICON: Record<PbSector, LucideIcon> = {
  digital: Layers,
  aiot: Waves,
  infra: Building2,
  agri: Sprout,
  other: Layers,
};

const STATUS_TONE: Record<PbStatus, StatusTone> = {
  inProgress: "success",
  completed: "info",
  delayed: "danger",
};

const STATUS_ICON: Record<PbStatus, LucideIcon> = {
  inProgress: Clock,
  completed: CheckCircle2,
  delayed: AlertTriangle,
};

export const PortfolioProjectCard = ({ project }: { project: PbPortfolioProject }) => {
  const t = useTranslations("projectBase");
  const SectorIcon = SECTOR_ICON[project.sector];
  const StatusIcon = STATUS_ICON[project.status];
  const delayed = project.status === "delayed";
  const barTone = delayed ? "warning" : "success";

  const metrics = [
    { icon: Layers, value: project.contractValue, label: t("portfolio.list.contract") },
    { icon: ChartColumnIncreasing, value: project.revenue, label: t("portfolio.list.revenue") },
    { icon: Coins, value: project.cost, label: t("portfolio.list.cost") },
    { icon: Target, value: project.profit, label: t("portfolio.list.profit") },
  ];

  return (
    <Link
      href={PATHS.PROJECT_BASE.DETAIL(project.id)}
      data-mock
      className="hover:border-primary/40 border-warning/90 bg-warning-soft/25 focus-visible:ring-ring/50 @container block rounded-2xl border border-dashed p-4 shadow-2xs transition outline-none focus-visible:ring-2"
    >
      <div className="flex items-start gap-3">
        <span className="bg-brand-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
          <SectorIcon aria-hidden className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-foreground text-sm font-bold tabular-nums">{project.code}</p>
            <StatusBadge tone={STATUS_TONE[project.status]}>
              <StatusIcon aria-hidden className="size-3" />
              {t(`status.${project.status}`)}
            </StatusBadge>
          </div>
          <TruncatedText text={project.name} lines={1} className="text-foreground text-sm" />
          <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-xs">
            <span className="inline-flex items-center gap-1">
              <Building2 aria-hidden className="size-3.5" />
              {project.client}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <CalendarDays aria-hidden className="size-3.5" />
              {project.start} – {project.end}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <ProgressBar value={project.progress} tone={barTone} ariaLabel={project.name} />
        <span
          className={cn(
            "shrink-0 text-sm font-bold tabular-nums",
            delayed ? "text-warning" : "text-success",
          )}
        >
          {project.progress}%
        </span>
        <ChevronRight aria-hidden className="text-muted-foreground size-4 shrink-0" />
      </div>

      <div className="mt-3 flex items-end gap-3">
        <dl className="grid min-w-0 flex-1 grid-cols-2 gap-2 @min-[28rem]:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="min-w-0 text-center">
              <metric.icon aria-hidden className="text-primary mx-auto size-4" />
              <dd className="text-foreground mt-0.5 text-sm font-bold whitespace-nowrap tabular-nums">
                {formatDecimal(metric.value)} {t("unit")}
              </dd>
              <dt className="text-muted-foreground text-xs leading-tight">{metric.label}</dt>
            </div>
          ))}
        </dl>
        <p
          className={cn(
            "flex shrink-0 flex-col items-center text-xs font-semibold",
            project.health === "atRisk" ? "text-warning" : "text-success",
          )}
        >
          {project.health === "atRisk" ? (
            <AlertTriangle aria-hidden className="size-4" />
          ) : (
            <CheckCircle2 aria-hidden className="size-4" />
          )}
          {t(`health.${project.health}`)}
        </p>
      </div>
    </Link>
  );
};
