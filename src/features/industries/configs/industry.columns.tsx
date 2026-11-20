import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
  type SharedTableFeatures,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { IndustryRecord } from "../types/industry.type";

const columnHelper = createColumnHelper<SharedTableFeatures, IndustryRecord>();

type FieldKey = "industryCol" | "descriptionCol" | "statusCol" | "updatedCol";

interface BuildIndustryColumnsOptions {
  tFields: (key: FieldKey) => string;
  statusLabel: (isActive: boolean) => string;
  rowActions: (record: IndustryRecord) => {
    onEdit: () => void;
    editLabel?: string;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
}

export const buildIndustryColumns = ({
  tFields,
  statusLabel,
  rowActions,
}: BuildIndustryColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => tFields("industryCol"),
      cell: ({ row }) => (
        <div className="max-w-72 min-w-48 space-y-0.5 whitespace-normal">
          <div className="text-primary font-mono text-xs font-semibold">{row.original.code}</div>
          <div className="text-foreground font-semibold">{row.original.name}</div>
        </div>
      ),
    }),
    columnHelper.accessor("description", {
      header: () => tFields("descriptionCol"),
      cell: ({ getValue }) => {
        const description = getValue();
        if (!description) return <span className="text-muted-foreground text-xs">—</span>;
        return (
          <TruncatedText
            text={description}
            lines={2}
            className="text-muted-foreground max-w-md min-w-56 text-sm whitespace-normal"
          />
        );
      },
    }),
    columnHelper.accessor("isActive", {
      header: () => tFields("statusCol"),
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() ? "success" : "neutral"} className="whitespace-nowrap">
          {statusLabel(getValue())}
        </StatusBadge>
      ),
    }),
    columnHelper.accessor("updatedAt", {
      header: () => tFields("updatedCol"),
      cell: ({ row }) => (
        <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
          {formatDisplayDate(row.original.updatedAt ?? row.original.createdAt)}
        </span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => <RowActionsMenu {...rowActions(row.original)} />,
    }),
  ]);
