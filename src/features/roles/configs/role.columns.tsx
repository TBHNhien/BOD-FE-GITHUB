import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
  type RowActionItem,
  type SharedTableFeatures,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { RoleListItem } from "../types/role.type";

const columnHelper = createColumnHelper<SharedTableFeatures, RoleListItem>();

type FieldKey = "roleCol" | "statusCol" | "createdCol";

interface BuildRoleColumnsOptions {
  tFields: (key: FieldKey) => string;
  statusLabel: (isActive: boolean) => string;
  localeName: (record: RoleListItem) => string;
  rowActions: (record: RoleListItem) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
}

export const buildRoleColumns = ({
  tFields,
  statusLabel,
  localeName,
  rowActions,
}: BuildRoleColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => tFields("roleCol"),
      cell: ({ row }) => (
        <div className="max-w-80 min-w-56 space-y-0.5 whitespace-normal">
          <div className="text-primary font-mono text-xs font-semibold">{row.original.code}</div>
          <div className="text-foreground font-semibold">{localeName(row.original)}</div>
          <div className="text-muted-foreground text-xs">{row.original.nameEn}</div>
        </div>
      ),
    }),
    columnHelper.accessor("isActive", {
      header: () => tFields("statusCol"),
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() ? "success" : "neutral"} className="whitespace-nowrap">
          {statusLabel(getValue())}
        </StatusBadge>
      ),
    }),
    columnHelper.accessor("createdAt", {
      header: () => tFields("createdCol"),
      cell: ({ getValue }) => (
        <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
          {formatDisplayDate(getValue())}
        </span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => <RowActionsMenu {...rowActions(row.original)} />,
    }),
  ]);
