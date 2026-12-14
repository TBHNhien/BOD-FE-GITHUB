"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  CheckCircle2,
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
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "@/features/projects";
import {
  EntityLogo,
  ProgressBar,
  resolveProjectDisplayLogoUrl,
  StatusBadge,
  TruncatedText,
  type StatusTone,
} from "@/shared/components";
import { useProjectScope } from "@/features/projects";
import { cn } from "@/shared/utils/cn";
import type { ProjectDashboardFeaturedProject } from "../types/project-dashboard.type";
import { formatProjectMoney, formatProjectPercent } from "../utils/project-dashboard.utils";

const LIFECYCLE_TONE: Record<ProjectLifecycleStatus, StatusTone> = {
  PLANNED: "neutral",
  IN_PROGRESS: "success",
  ON_HOLD: "warning",
  ACCEPTED: "info",
  CANCELLED: "danger",
};

const LIFECYCLE_ICON: Record<ProjectLifecycleStatus, LucideIcon> = {
  PLANNED: Clock,
  IN_PROGRESS: Clock,
  ON_HOLD: PauseCircle,
  ACCEPTED: CheckCircle2,
  CANCELLED: XCircle,
};

const SCHEDULE_TONE: Record<ProjectScheduleStatus, "success" | "warning" | "danger" | "neutral"> = {
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
  NOT_ASSESSED: "neutral",
};

const SCHEDULE_ICON: Record<ProjectScheduleStatus, LucideIcon> = {
  ON_TRACK: CheckCircle2,
  AT_RISK: AlertTriangle,
  DELAYED: AlertTriangle,
  NOT_ASSESSED: CircleHelp,
};

const formatDateRange = (
  start: string | null,
  plannedEnd: string | null,
  actualEnd: string | null,
): string => {
  const end = actualEnd ?? plannedEnd;
  if (!start && !end) return "—";
  if (!start) return end ?? "—";
  if (!end) return start;
  return `${start} – ${end}`;
};

export const PortfolioProjectCard = ({
  project,
  hideCustomerMeta = false,
}: {
  project: ProjectDashboardFeaturedProject;
  /** Ẩn dòng tên khách hàng khi thẻ đã nằm trong khay gom theo chính Khách hàng đó. */
  hideCustomerMeta?: boolean;
}) => {
  const tProjects = useTranslations("projects");
  const t = useTranslations("projectBase");
  const { isDx, basePaths } = useProjectScope();
  const StatusIcon = LIFECYCLE_ICON[project.status];
  const ScheduleIcon = SCHEDULE_ICON[project.scheduleStatus];
  const delayed = project.scheduleStatus === "DELAYED";
  const atRisk = project.scheduleStatus === "AT_RISK";
  const barTone = delayed || atRisk ? "warning" : "success";
  const industryLabel =
    project.primaryIndustryName ?? project.industries[0]?.name ?? t("portfolio.list.noIndustry");

  const metrics = [
    {
      icon: Layers,
      value: project.contractValue,
      label: t("portfolio.list.contract"),
    },
    {
      icon: ChartColumnIncreasing,
      value: project.recognizedRevenue,
      label: t("portfolio.list.revenue"),
    },
    { icon: Coins, value: project.totalCost, label: t("portfolio.list.cost") },
    { icon: Target, value: project.profit, label: t("portfolio.list.profit") },
  ];

  return (
    <Link
      href={basePaths.DETAIL(project.id)}
      className="border-border/90 bg-card hover:border-primary/45 focus-visible:ring-ring/50 @container flex h-full flex-col rounded-xl border p-4 shadow-2xs transition-[transform,border-color,box-shadow] duration-250 ease-[var(--ease-macos)] outline-none hover:-translate-y-0.5 hover:shadow-[0_8px_22px_-6px_rgba(23,37,30,0.10),0_2px_6px_-2px_rgba(12,130,83,0.08)] focus-visible:ring-2 active:translate-y-0 active:scale-[0.985]"
    >
      <div className="flex flex-1 flex-col @min-[48rem]:grid @min-[48rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] @min-[48rem]:items-center @min-[48rem]:gap-6">
        <div className="flex min-w-0 flex-col">
          <div className="flex items-start gap-3">
            <EntityLogo
              src={resolveProjectDisplayLogoUrl({
                projectId: project.id,
                logoFileId: project.logoFileId,
                customerPartnerId: project.customerPartnerId,
                customerLogoFileId: project.customerLogoFileId,
              })}
              alt={project.name}
              fallbackIcon={Layers}
              size="md"
              className="mt-0.5 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="text-foreground font-mono text-xs font-bold tabular-nums">
                  {project.code}
                </p>
                <StatusBadge tone={LIFECYCLE_TONE[project.status]}>
                  <StatusIcon aria-hidden className="size-3" />
                  {tProjects(`status.${project.status}`)}
                </StatusBadge>
              </div>
              <TruncatedText
                text={project.name}
                lines={1}
                className="text-foreground mt-0.5 text-sm font-bold"
              />
              <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                {!hideCustomerMeta && (
                  <span className="inline-flex min-w-0 items-center gap-1">
                    <Building2 aria-hidden className="size-3.5 shrink-0" />
                    <TruncatedText
                      text={project.customerName ?? t("portfolio.list.noCustomer")}
                      lines={1}
                    />
                  </span>
                )}
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <CalendarDays aria-hidden className="size-3.5 shrink-0" />
                  {formatDateRange(
                    project.startDate,
                    project.plannedEndDate,
                    project.actualEndDate,
                  )}
                </span>
                {!isDx && (
                  <span className="inline-flex min-w-0 items-center gap-1">
                    <Layers aria-hidden className="size-3.5 shrink-0" />
                    <TruncatedText text={industryLabel} lines={1} />
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2.5">
            <ProgressBar
              value={project.progressPercent ?? 0}
              tone={barTone}
              ariaLabel={project.name}
            />
            <span
              className={cn(
                "shrink-0 text-xs font-bold tabular-nums",
                delayed || atRisk ? "text-warning" : "text-success",
              )}
            >
              {formatProjectPercent(project.progressPercent)}
            </span>
          </div>
        </div>

        <div className="border-border mt-3 flex flex-col justify-between border-t pt-3 @min-[48rem]:mt-0 @min-[48rem]:border-t-0 @min-[48rem]:border-l @min-[48rem]:pt-0 @min-[48rem]:pl-5">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2 @min-[28rem]:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="text-muted-foreground inline-flex items-center gap-1 text-[11px] leading-tight">
                  <metric.icon aria-hidden className="text-primary size-3 shrink-0" />
                  <span className="truncate">{metric.label}</span>
                </dt>
                <dd className="text-foreground mt-0.5 text-xs font-bold tabular-nums">
                  {formatProjectMoney(metric.value, project.currency)}
                </dd>
              </div>
            ))}
          </dl>
          <p
            className={cn(
              "mt-2.5 inline-flex items-center gap-1 text-xs font-semibold",
              SCHEDULE_TONE[project.scheduleStatus] === "danger" && "text-destructive",
              SCHEDULE_TONE[project.scheduleStatus] === "warning" && "text-warning",
              SCHEDULE_TONE[project.scheduleStatus] === "success" && "text-success",
              SCHEDULE_TONE[project.scheduleStatus] === "neutral" && "text-muted-foreground",
            )}
          >
            <ScheduleIcon aria-hidden className="size-3.5" />
            {tProjects(`schedule.${project.scheduleStatus}`)}
          </p>
        </div>
      </div>
    </Link>
  );
};
