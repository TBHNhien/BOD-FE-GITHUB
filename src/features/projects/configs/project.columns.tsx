import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type SharedTableFeatures,
  type StatusTone,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { ProjectHealthBar } from "../components/ProjectHealthBar";
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "../constants/project.constants";
import type { ProjectListItem } from "../types/project.type";
import {
  EM_DASH,
  getPnlToneClass,
  industryLabel,
  readProjectFigures,
} from "../utils/project.metrics";

const columnHelper = createColumnHelper<SharedTableFeatures, ProjectListItem>();

export const LIFECYCLE_TONE: Record<ProjectLifecycleStatus, StatusTone> = {
  PLANNED: "info",
  IN_PROGRESS: "success",
  ON_HOLD: "warning",
  ACCEPTED: "neutral",
  CANCELLED: "danger",
};

export const SCHEDULE_TONE: Record<ProjectScheduleStatus, StatusTone> = {
  NOT_ASSESSED: "neutral",
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
};

export type ProjectListMetaKey = "headcount" | "manMonths" | "duration" | "pnl" | "costShort";

interface BuildProjectColumnsOptions {
  tFields: (key: string) => string;
  tStatus: (key: ProjectLifecycleStatus) => string;
  tSchedule: (key: ProjectScheduleStatus) => string;
  tMeta: (key: ProjectListMetaKey, values: Record<string, string | number>) => string;
  canUpdate: boolean;
  canDelete: boolean;
  onEdit: (record: ProjectListItem) => void;
  onDelete: (record: ProjectListItem) => void;
}

export const buildProjectColumns = ({
  tFields,
  tStatus,
  tSchedule,
  tMeta,
  canUpdate,
  canDelete,
  onEdit,
  onDelete,
}: BuildProjectColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => tFields("project"),
      cell: ({ row }) => (
        <div className="max-w-56 min-w-44 space-y-0.5">
          <div className="text-primary font-mono text-xs font-semibold">{row.original.code}</div>
          <TruncatedText
            text={row.original.name}
            lines={2}
            className="text-foreground font-semibold"
          />
          <TruncatedText
            text={industryLabel(row.original.industries)}
            lines={1}
            className="text-muted-foreground text-xs"
          />
        </div>
      ),
    }),
    columnHelper.accessor("managerName", {
      header: () => tFields("pmShort"),
      cell: ({ getValue }) => (
        <TruncatedText
          text={getValue() || EM_DASH}
          lines={2}
          className="text-foreground max-w-36 min-w-28"
        />
      ),
    }),
    columnHelper.display({
      id: "revenue",
      header: () => tFields("revenueShort"),
      cell: ({ row }) => {
        const figures = readProjectFigures(row.original);
        if (figures.revenueBillion === null || figures.plannedPnlBillion === null) {
          return <span className="text-muted-foreground">{EM_DASH}</span>;
        }
        return (
          <div className="tabular-nums">
            <div className="text-foreground font-semibold">
              {formatBillionVnd(figures.revenueBillion)}
            </div>
            <div className={cn("text-xs font-medium", getPnlToneClass(figures.plannedPnlBillion))}>
              {tMeta("pnl", { value: formatSignedBillionVnd(figures.plannedPnlBillion) })}
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor("headcount", {
      header: () => tFields("resources"),
      cell: ({ row }) => (
        <div className="tabular-nums">
          <div className="text-foreground">
            {tMeta("headcount", { value: row.original.headcount })}
          </div>
          <div className="text-muted-foreground text-xs">
            {tMeta("manMonths", { value: formatDecimal(row.original.estimatedManMonths) })}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor("plannedAcceptanceDate", {
      header: () => tFields("timelineShort"),
      cell: ({ row }) => {
        const { durationMonths } = readProjectFigures(row.original);
        const endLabel = formatDisplayDate(
          row.original.plannedAcceptanceDate || row.original.plannedEndDate || "",
        );
        return (
          <div className="tabular-nums">
            <div className="text-foreground">
              {tMeta("duration", { value: formatDecimal(durationMonths) })}
            </div>
            <div className="text-muted-foreground text-xs whitespace-nowrap">
              {formatDisplayDate(row.original.startDate)} → {endLabel}
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor("progressPercent", {
      header: () => tFields("progressCost"),
      cell: ({ row }) => {
        const figures = readProjectFigures(row.original);
        const usage = figures.budgetUsagePercent;
        return (
          <div className="w-28 space-y-1.5">
            <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
              <span className="text-foreground font-semibold">{row.original.progressPercent}%</span>
              <span
                className={cn(
                  figures.isCostOverrun ? "text-warning font-semibold" : "text-muted-foreground",
                )}
              >
                {usage === null ? EM_DASH : tMeta("costShort", { value: Math.round(usage) })}
              </span>
            </div>
            <ProjectHealthBar
              progress={row.original.progressPercent}
              costUsedPercent={usage ?? 0}
              isCostOverrun={figures.isCostOverrun}
            />
          </div>
        );
      },
    }),
    columnHelper.accessor("scheduleStatus", {
      header: () => tFields("statusShort"),
      cell: ({ row }) => (
        <div className="space-y-1">
          <StatusBadge
            tone={SCHEDULE_TONE[row.original.scheduleStatus]}
            className="whitespace-nowrap"
          >
            {tSchedule(row.original.scheduleStatus)}
          </StatusBadge>
          <div className="text-muted-foreground text-xs">{tStatus(row.original.status)}</div>
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => (
        <RowActionsMenu
          onEdit={() => onEdit(row.original)}
          readOnly={!canUpdate}
          onDelete={canDelete ? () => onDelete(row.original) : undefined}
        />
      ),
    }),
  ]);
