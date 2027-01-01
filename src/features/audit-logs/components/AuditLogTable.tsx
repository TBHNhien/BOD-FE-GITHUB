import { formatUserDisplayName } from "@/shared/types/user-salutation";
import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { createColumnHelper } from "@tanstack/react-table";
import {
  DataTable,
  RowActionsMenu,
  StatusBadge,
  TruncatedText,
  type SharedTableFeatures,
} from "@/shared/components";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { auditLogRowId } from "../constants/audit-log.constants";
import type { AuditLogListItem } from "../types/audit-log.type";
import { auditActionTone, summarizeModifiedFields } from "../utils/audit-log.display";

const column = createColumnHelper<SharedTableFeatures, AuditLogListItem>();

interface AuditLogTableProps {
  items: AuditLogListItem[];
  actionLabel: (action: string) => string;
  entityLabel: (table: string) => string;
  onOpenDetail?: (record: AuditLogListItem) => void;
}

export const AuditLogTable = ({
  items,
  actionLabel,
  entityLabel,
  onOpenDetail,
}: AuditLogTableProps) => {
  const t = useTranslations("audits");
  const tCommon = useTranslations("common");

  const columns = useMemo(
    () =>
      column.columns([
        column.accessor("createdAt", {
          header: t("fields.timeCol"),
          cell: ({ cell }) => formatDisplayDateTime(cell.getValue()),
        }),
        column.accessor("creatorName", {
          header: t("fields.actorCol"),
          cell: ({ row }) => (
            <span className="block max-w-48 font-semibold wrap-break-word whitespace-normal">
              {formatUserDisplayName({
                fullName: row.original.creatorName,
                salutation: row.original.creatorSalutation,
              }) || t("maskedActor")}
            </span>
          ),
        }),
        column.accessor("action", {
          header: t("fields.actionCol"),
          cell: ({ cell }) => (
            <StatusBadge tone={auditActionTone(cell.getValue())}>
              {actionLabel(cell.getValue())}
            </StatusBadge>
          ),
        }),
        column.accessor("entityTable", {
          header: t("fields.entityCol"),
          cell: ({ row }) => (
            <div className="max-w-48 wrap-break-word whitespace-normal">
              {entityLabel(row.original.entityTable)}{" "}
              <span className="text-primary font-mono text-xs">#{row.original.entityId}</span>
            </div>
          ),
        }),
        column.accessor("modifiedFields", {
          header: t("fields.fieldsCol"),
          cell: ({ cell }) => (
            <TruncatedText
              text={summarizeModifiedFields(cell.getValue() ?? [])}
              className="text-muted-foreground max-w-56 text-xs wrap-break-word whitespace-normal"
              lines={2}
            />
          ),
        }),
        ...(onOpenDetail
          ? [
              column.display({
                id: "actions",
                header: () => <span className="sr-only">{tCommon("view")}</span>,
                cell: ({ row }) => (
                  <RowActionsMenu readOnly onEdit={() => onOpenDetail(row.original)} />
                ),
              }),
            ]
          : []),
      ]),
    [actionLabel, entityLabel, onOpenDetail, t, tCommon],
  );

  return (
    <DataTable data={items} columns={columns} getRowId={auditLogRowId} onRowClick={onOpenDetail} />
  );
};
