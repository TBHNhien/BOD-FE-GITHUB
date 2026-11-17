import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
  type SharedTableFeatures,
  type StatusTone,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { ProjectStatus } from "../constants/project.constants";
import type { ProjectRecord } from "../types/project.type";

const columnHelper = createColumnHelper<SharedTableFeatures, ProjectRecord>();

export const PROJECT_STATUS_TONE: Record<ProjectStatus, StatusTone> = {
  on_track: "success",
  watching: "warning",
  almost_done: "info",
  completed: "neutral",
};

interface BuildProjectColumnsOptions {
  tFields: (key: string) => string;
  tStatus: (key: ProjectStatus) => string;
  canDelete: boolean;
  onEdit: (record: ProjectRecord) => void;
  onDelete: (record: ProjectRecord) => void;
}

export const buildProjectColumns = ({
  tFields,
  tStatus,
  canDelete,
  onEdit,
  onDelete,
}: BuildProjectColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("code", {
      header: () => tFields("code"),
      cell: ({ getValue }) => (
        <span className="text-primary font-mono text-xs font-semibold">{getValue()}</span>
      ),
    }),
    columnHelper.accessor("name", {
      header: () => tFields("name"),
      cell: ({ row }) => (
        <div>
          <div className="text-foreground font-semibold">{row.original.name}</div>
          <div className="text-muted-foreground text-xs">
            {row.original.businessUnit} • {row.original.domain}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor("pmName", {
      header: () => tFields("pmName"),
      cell: ({ getValue }) => <span className="text-foreground">{getValue()}</span>,
    }),
    columnHelper.accessor("contractValue", {
      header: () => tFields("contractValue"),
      cell: ({ row }) => {
        const pnl = Number((row.original.contractValue - row.original.costBudget).toFixed(1));
        return (
          <div>
            <div className="text-foreground font-semibold">
              {formatBillionVnd(row.original.contractValue)}
            </div>
            <div className="text-xs text-emerald-600">PnL: +{formatBillionVnd(pnl)}</div>
          </div>
        );
      },
    }),
    columnHelper.accessor("progress", {
      header: () => tFields("progress"),
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 100 6" className="h-1.5 w-20 overflow-hidden rounded-full">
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
    columnHelper.accessor("endDate", {
      header: () => tFields("endDate"),
      cell: ({ getValue }) => (
        <span className="text-muted-foreground text-xs">{formatDisplayDate(getValue())}</span>
      ),
    }),
    columnHelper.accessor("status", {
      header: () => tFields("status"),
      cell: ({ getValue }) => {
        const status = getValue();
        return <StatusBadge tone={PROJECT_STATUS_TONE[status]}>{tStatus(status)}</StatusBadge>;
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
