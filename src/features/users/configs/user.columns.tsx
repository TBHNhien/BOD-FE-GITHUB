import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type RowActionItem,
  type SharedTableFeatures,
} from "@/shared/components";
import type { UserListItem } from "../types/user.type";

const columnHelper = createColumnHelper<SharedTableFeatures, UserListItem>();

type FieldKey = "accountCol" | "roleCol" | "statusCol" | "emailCol";

interface BuildUserColumnsOptions {
  tFields: (key: FieldKey) => string;
  statusLabel: (verified: boolean) => string;
  rowActions: (record: UserListItem) => {
    onEdit: () => void;
    readOnly?: boolean;
    extraActions: RowActionItem[];
    onDelete?: () => void;
  };
}

export const buildUserColumns = ({ tFields, statusLabel, rowActions }: BuildUserColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("fullName", {
      header: () => tFields("accountCol"),
      cell: ({ row }) => (
        <div className="max-w-80 min-w-56 space-y-0.5 whitespace-normal">
          <div className="text-primary font-mono text-xs font-semibold">
            {row.original.username}
          </div>
          <div className="text-foreground font-semibold">{row.original.fullName}</div>
        </div>
      ),
    }),
    columnHelper.accessor("email", {
      header: () => tFields("emailCol"),
      cell: ({ getValue }) => (
        <TruncatedText
          text={getValue()}
          lines={1}
          className="text-muted-foreground max-w-56 text-sm"
        />
      ),
    }),
    columnHelper.accessor("roleName", {
      header: () => tFields("roleCol"),
      cell: ({ getValue }) => (
        <span className="text-muted-foreground text-sm">{getValue() || "—"}</span>
      ),
    }),
    columnHelper.accessor("status", {
      header: () => tFields("statusCol"),
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() ? "success" : "neutral"} className="whitespace-nowrap">
          {statusLabel(getValue())}
        </StatusBadge>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => <RowActionsMenu {...rowActions(row.original)} />,
    }),
  ]);
