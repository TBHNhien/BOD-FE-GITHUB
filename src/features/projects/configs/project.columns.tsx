import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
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
import type { ProjectStatus } from "../constants/project.constants";
import type { ProjectRecord } from "../types/project.type";
import { computeProjectMetrics, getPnlToneClass } from "../utils/project.metrics";

const columnHelper = createColumnHelper<SharedTableFeatures, ProjectRecord>();

export const PROJECT_STATUS_TONE: Record<ProjectStatus, StatusTone> = {
  on_track: "success",
  watching: "warning",
  almost_done: "info",
  completed: "neutral",
};

export type ProjectListMetaKey = "headcount" | "manMonths" | "duration" | "pnl";

interface BuildProjectColumnsOptions {
  tFields: (key: string) => string;
  tStatus: (key: ProjectStatus) => string;
  tMeta: (key: ProjectListMetaKey, values: Record<string, string | number>) => string;
  canDelete: boolean;
  onEdit: (record: ProjectRecord) => void;
  onDelete: (record: ProjectRecord) => void;
}

export const buildProjectColumns = ({
  tFields,
  tStatus,
  tMeta,
  canDelete,
  onEdit,
  onDelete,
}: BuildProjectColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => tFields("project"),
      cell: ({ row }) => (
        <div className="max-w-52 min-w-44 space-y-0.5 whitespace-normal">
          <div className="text-primary font-mono text-xs font-semibold">{row.original.code}</div>
          <div className="text-foreground font-semibold">{row.original.name}</div>
          <div className="text-muted-foreground text-xs">
            {row.original.businessUnit} • {row.original.domain}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor("pmName", {
      header: () => tFields("pmShort"),
      cell: ({ getValue }) => (
        <span className="text-foreground block max-w-36 whitespace-normal">{getValue()}</span>
      ),
    }),
    columnHelper.accessor("contractValue", {
      header: () => tFields("revenuePnl"),
      cell: ({ row }) => {
        const { plannedPnl } = computeProjectMetrics(row.original);
        return (
          <div className="tabular-nums">
            <div className="text-foreground font-semibold">
              {formatBillionVnd(row.original.contractValue)}
            </div>
            <div className={cn("text-xs font-medium", getPnlToneClass(plannedPnl))}>
              {tMeta("pnl", { value: formatSignedBillionVnd(plannedPnl) })}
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
            {tMeta("manMonths", { value: formatDecimal(row.original.manMonths) })}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor("endDate", {
      header: () => tFields("timeline"),
      cell: ({ row }) => {
        const { durationMonths } = computeProjectMetrics(row.original);
        return (
          <div className="tabular-nums">
            <div className="text-foreground">
              {tMeta("duration", { value: formatDecimal(durationMonths) })}
            </div>
            <div className="text-muted-foreground text-xs whitespace-nowrap">
              {formatDisplayDate(row.original.startDate)} →{" "}
              {formatDisplayDate(row.original.endDate)}
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor("progress", {
      header: () => tFields("progressShort"),
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 100 6" className="h-1.5 w-16 overflow-hidden rounded-full">
            <rect width="100" height="6" rx="3" className="fill-muted" />
            <rect
              width={Math.min(100, Math.max(0, row.original.progress))}
              height="6"
              rx="3"
              className={row.original.status === "watching" ? "fill-warning" : "fill-primary"}
            />
          </svg>
          <span className="text-muted-foreground text-xs font-medium">
            {row.original.progress}%
          </span>
        </div>
      ),
    }),
    columnHelper.accessor("status", {
      header: () => tFields("status"),
      cell: ({ getValue }) => {
        const status = getValue();
        return (
          <StatusBadge tone={PROJECT_STATUS_TONE[status]} className="whitespace-nowrap">
            {tStatus(status)}
          </StatusBadge>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => (
        <RowActionsMenu
          onEdit={() => onEdit(row.original)}
          onDelete={canDelete ? () => onDelete(row.original) : undefined}
        />
      ),
    }),
  ]);
