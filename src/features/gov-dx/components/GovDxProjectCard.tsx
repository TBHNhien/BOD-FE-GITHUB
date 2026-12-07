"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock,
  Coins,
  Layers,
  PauseCircle,
  Target,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { DxProjectItem } from "@/features/digital-transform-revenue";
import { ProgressBar, StatusBadge, TruncatedText, type StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";

const LIFECYCLE_KEYS = ["PLANNED", "IN_PROGRESS", "ON_HOLD", "ACCEPTED", "CANCELLED"] as const;
type LifecycleKey = (typeof LIFECYCLE_KEYS)[number];
const isLifecycle = (value: string): value is LifecycleKey =>
  (LIFECYCLE_KEYS as readonly string[]).includes(value);

const SCHEDULE_KEYS = ["ON_TRACK", "AT_RISK", "DELAYED", "NOT_ASSESSED"] as const;
type ScheduleKey = (typeof SCHEDULE_KEYS)[number];
const isSchedule = (value: string): value is ScheduleKey =>
  (SCHEDULE_KEYS as readonly string[]).includes(value);

const LIFECYCLE_TONE: Record<LifecycleKey, StatusTone> = {
  PLANNED: "neutral",
  IN_PROGRESS: "success",
  ON_HOLD: "warning",
  ACCEPTED: "info",
  CANCELLED: "danger",
};

const LIFECYCLE_ICON: Record<LifecycleKey, LucideIcon> = {
  PLANNED: Clock,
  IN_PROGRESS: Clock,
  ON_HOLD: PauseCircle,
  ACCEPTED: CheckCircle2,
  CANCELLED: XCircle,
};

const SCHEDULE_TONE: Record<ScheduleKey, "success" | "warning" | "danger" | "neutral"> = {
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
  NOT_ASSESSED: "neutral",
};

const SCHEDULE_ICON: Record<ScheduleKey, LucideIcon> = {
  ON_TRACK: CheckCircle2,
  AT_RISK: AlertTriangle,
  DELAYED: AlertTriangle,
  NOT_ASSESSED: CircleHelp,
};

const money = (value: number, currency: string): string =>
  currency === "VND" ? formatVndCurrency(value) : `${formatNumber(value)} ${currency}`;

const formatDateRange = (
  start: string | null,
  plannedEnd: string | null,
  actualEnd: string | null,
): string => {
  const end = actualEnd ?? plannedEnd;
  if (!start && !end) return "—";
  if (!start) return formatDisplayDate(end);
  if (!end) return formatDisplayDate(start);
  return `${formatDisplayDate(start)} – ${formatDisplayDate(end)}`;
};

/** Thẻ dự án tỉnh — pattern PortfolioProjectCard, map đủ field BE DxProjectItem. */
export const GovDxProjectCard = ({ project }: { project: DxProjectItem }) => {
  const t = useTranslations("govDx");
  const tProjects = useTranslations("projects");
  const lifecycle = isLifecycle(project.status) ? project.status : null;
  const schedule = isSchedule(project.scheduleStatus) ? project.scheduleStatus : null;
  const statusTone = lifecycle ? LIFECYCLE_TONE[lifecycle] : "neutral";
  const StatusIcon = lifecycle ? LIFECYCLE_ICON[lifecycle] : Clock;
  const scheduleTone = schedule ? SCHEDULE_TONE[schedule] : "neutral";
  const ScheduleIcon = schedule ? SCHEDULE_ICON[schedule] : CircleHelp;
  const delayed = schedule === "DELAYED";
  const atRisk = schedule === "AT_RISK";
  const barTone = delayed || atRisk ? "warning" : "success";
  const progress = project.progressPercent ?? 0;
  const profit = project.revenue - project.actualCost;
  const statusLabel = lifecycle ? tProjects(`status.${lifecycle}`) : project.status;
  const scheduleLabel = schedule ? tProjects(`schedule.${schedule}`) : project.scheduleStatus;

  const metrics = [
    {
      icon: Layers,
      value: project.contractValue,
      label: t("projectCard.contract"),
    },
    {
      icon: ChartColumnIncreasing,
      value: project.revenue,
      label: t("projectCard.revenue"),
    },
    {
      icon: Coins,
      value: project.actualCost,
      label: t("projectCard.cost"),
    },
    {
      icon: Target,
      value: profit,
      label: t("projectCard.profit"),
    },
  ];

  return (
    <Link
      href={PATHS.PROJECT_BASE.DETAIL(String(project.id))}
      className="border-border bg-card hover:border-primary/40 focus-visible:ring-ring/50 @container block rounded-2xl border p-5 shadow-2xs transition outline-none focus-visible:ring-2"
    >
      <div className="flex items-start gap-3">
        <Layers aria-hidden className="text-primary mt-0.5 size-5 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-foreground font-mono text-sm font-bold tabular-nums">
              {project.code}
            </p>
            <StatusBadge tone={statusTone}>
              <StatusIcon aria-hidden className="size-3" />
              {statusLabel}
            </StatusBadge>
          </div>
          <TruncatedText
            text={project.name}
            lines={1}
            className="text-foreground text-sm font-bold"
          />
          <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-xs">
            <span className="inline-flex items-center gap-1">
              <Building2 aria-hidden className="size-3.5" />
              {project.partnerName || t("projectCard.noPartner")}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <CalendarDays aria-hidden className="size-3.5" />
              {formatDateRange(project.startDate, project.plannedEndDate, project.actualEndDate)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <ProgressBar value={progress} tone={barTone} ariaLabel={project.name} />
        <span
          className={cn(
            "shrink-0 text-sm font-bold tabular-nums",
            delayed || atRisk ? "text-warning" : "text-success",
          )}
        >
          {project.progressPercent == null ? "—" : `${formatNumber(progress)}%`}
        </span>
        <ChevronRight aria-hidden className="text-muted-foreground size-4 shrink-0" />
      </div>

      <div className="mt-3 flex flex-col gap-3 @min-[26rem]:flex-row @min-[26rem]:items-end">
        <dl className="grid min-w-0 flex-1 grid-cols-2 gap-2.5 @min-[28rem]:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="min-w-0 text-left @min-[28rem]:text-center">
              <metric.icon aria-hidden className="text-primary size-4 @min-[28rem]:mx-auto" />
              <dd className="text-foreground mt-0.5 text-sm font-bold tabular-nums">
                {money(metric.value, project.currency)}
              </dd>
              <dt className="text-muted-foreground text-xs leading-tight">{metric.label}</dt>
            </div>
          ))}
        </dl>
        <p
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold @min-[26rem]:flex-col @min-[26rem]:gap-0.5",
            scheduleTone === "danger" && "text-destructive",
            scheduleTone === "warning" && "text-warning",
            scheduleTone === "success" && "text-success",
            scheduleTone === "neutral" && "text-muted-foreground",
          )}
        >
          <ScheduleIcon aria-hidden className="size-4" />
          {scheduleLabel}
        </p>
      </div>

      <p className="text-muted-foreground mt-2 text-xs tabular-nums">
        {t("projectCard.collected", { amount: money(project.collectedAmount, project.currency) })}
      </p>
    </Link>
  );
};
