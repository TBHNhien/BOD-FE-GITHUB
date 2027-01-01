"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { ScrollText } from "lucide-react";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  Skeleton,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { cn } from "@/shared/utils/cn";
import { auditLogQueries } from "../queries/audit-log.queries";
import type { AuditLogListItem } from "../types/audit-log.type";
import { auditActionTone, formatAuditValue } from "../utils/audit-log.display";

interface AuditLogDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  changeSetId: string | null;
  focus?: Pick<AuditLogListItem, "entityTable" | "entityId" | "action"> | null;
  actionLabel: (action: string) => string;
  entityLabel: (table: string) => string;
  maskedLabel: string;
}

export const AuditLogDetailDrawer = ({
  open,
  onOpenChange,
  changeSetId,
  focus,
  actionLabel,
  entityLabel,
  maskedLabel,
}: AuditLogDetailDrawerProps) => {
  const t = useTranslations("audits");
  const tCommon = useTranslations("common");
  const detailQuery = useQuery({
    ...auditLogQueries.detail(changeSetId ?? ""),
    enabled: open && Boolean(changeSetId),
  });

  const detail = detailQuery.data;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("detailTitle")}
      description={changeSetId ?? undefined}
      icon={<ScrollText className="size-4" />}
      footer={
        <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
          {tCommon("close")}
        </AppButton>
      }
    >
      {!changeSetId ? null : detailQuery.isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      ) : detailQuery.isError || !detail ? (
        <ErrorState error={detailQuery.error} onRetry={() => void detailQuery.refetch()} />
      ) : (
        <div className="space-y-5">
          <div className="space-y-1.5">
            <p className="text-muted-foreground text-xs tabular-nums">
              {formatDisplayDateTime(detail.createdAt)}
            </p>
            <p className="text-foreground text-sm font-semibold">
              {formatUserDisplayName({
                fullName: detail.creatorName,
                salutation: detail.creatorSalutation,
              }) || maskedLabel}
            </p>
            {Boolean(detail.creatorEmail) && (
              <p className="text-muted-foreground text-xs">{detail.creatorEmail}</p>
            )}
            <p className="text-muted-foreground font-mono text-xs">
              {detail.ipAddress || "—"}
              {detail.userAgent ? ` · ${detail.userAgent}` : ""}
            </p>
          </div>

          <div className="space-y-3">
            {(detail.changes ?? []).map((change) => {
              const isFocus =
                focus != null &&
                change.entityTable === focus.entityTable &&
                change.entityId === focus.entityId &&
                change.action === focus.action;

              return (
                <div
                  key={`${change.entityTable}:${change.entityId}:${change.action}`}
                  className={cn(
                    "border-border rounded-2xl border p-4",
                    isFocus && "border-primary/50 bg-brand-soft/40",
                  )}
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <StatusBadge tone={auditActionTone(change.action)}>
                      {actionLabel(change.action)}
                    </StatusBadge>
                    <span className="text-foreground text-sm font-semibold">
                      {entityLabel(change.entityTable)}
                    </span>
                    <span className="text-primary font-mono text-xs font-semibold">
                      #{change.entityId}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {(change.modifiedFields ?? []).map((field) => (
                      <li
                        key={`${field.fieldName}-${field.oldValue}-${field.newValue}`}
                        className="bg-muted/35 rounded-xl px-3 py-2"
                      >
                        <p className="text-foreground text-xs font-semibold">{field.fieldName}</p>
                        <div className="text-muted-foreground mt-1 grid gap-1 text-xs md:grid-cols-2">
                          <TruncatedText
                            lines={2}
                            text={`${t("fields.oldValue")}: ${formatAuditValue(field.oldValue, maskedLabel)}`}
                          />
                          <TruncatedText
                            lines={2}
                            text={`${t("fields.newValue")}: ${formatAuditValue(field.newValue, maskedLabel)}`}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </FormDrawer>
  );
};
