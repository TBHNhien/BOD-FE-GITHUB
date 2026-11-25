import { createColumnHelper } from "@tanstack/react-table";
import {
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type SharedTableFeatures,
} from "@/shared/components";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import type { AuditLogListItem } from "../types/audit-log.type";
import { auditActionTone, summarizeModifiedFields } from "../utils/audit-log.display";

const columnHelper = createColumnHelper<SharedTableFeatures, AuditLogListItem>();

type FieldKey = "timeCol" | "actorCol" | "actionCol" | "entityCol" | "fieldsCol" | "ipCol";

interface BuildAuditLogColumnsOptions {
  tFields: (key: FieldKey) => string;
  actionLabel: (action: string) => string;
  entityLabel: (table: string) => string;
  maskedLabel: string;
  rowActions: (record: AuditLogListItem) => {
    onEdit: () => void;
    readOnly?: boolean;
  };
}

export const buildAuditLogColumns = ({
  tFields,
  actionLabel,
  entityLabel,
  maskedLabel,
  rowActions,
}: BuildAuditLogColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("createdAt", {
      header: () => tFields("timeCol"),
      cell: ({ getValue }) => (
        <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
          {formatDisplayDateTime(getValue())}
        </span>
      ),
    }),
    columnHelper.accessor("creatorName", {
      header: () => tFields("actorCol"),
      cell: ({ row }) => {
        const name = row.original.creatorName?.trim();
        const email = row.original.creatorEmail?.trim();
        return (
          <div className="max-w-56 min-w-40 space-y-0.5 whitespace-normal">
            <div className="text-foreground text-sm font-semibold">{name || maskedLabel}</div>
            {Boolean(email) && (
              <TruncatedText text={email!} className="text-muted-foreground text-xs" lines={1} />
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor("action", {
      header: () => tFields("actionCol"),
      cell: ({ getValue }) => (
        <StatusBadge tone={auditActionTone(getValue())} className="whitespace-nowrap">
          {actionLabel(getValue())}
        </StatusBadge>
      ),
    }),
    columnHelper.accessor("entityTable", {
      header: () => tFields("entityCol"),
      cell: ({ row }) => (
        <div className="max-w-56 min-w-40 space-y-0.5 whitespace-normal">
          <div className="text-foreground text-sm font-semibold">
            {entityLabel(row.original.entityTable)}
          </div>
          <div className="text-primary font-mono text-xs font-semibold">
            #{row.original.entityId}
          </div>
        </div>
      ),
    }),
    columnHelper.display({
      id: "fields",
      header: () => tFields("fieldsCol"),
      cell: ({ row }) => (
        <TruncatedText
          text={summarizeModifiedFields(row.original.modifiedFields ?? [])}
          className="text-muted-foreground max-w-64 text-xs"
          lines={2}
        />
      ),
    }),
    columnHelper.accessor("ipAddress", {
      header: () => tFields("ipCol"),
      cell: ({ getValue }) => (
        <span className="text-muted-foreground font-mono text-xs tabular-nums">
          {getValue() || "—"}
        </span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => <RowActionsMenu {...rowActions(row.original)} />,
    }),
  ]);
