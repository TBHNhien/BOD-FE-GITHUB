"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  Check,
  Rocket,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { DetailSheet, SectionCard, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { AlertKind, RiskOverviewData } from "../../types/risk.type";

const ALERT_ICON: Record<AlertKind, LucideIcon> = {
  project: AlertTriangle,
  debt: Banknote,
  release: Rocket,
  capacity: UsersRound,
};

export const RiskPriorityAlertsCard = ({
  alerts,
}: {
  alerts: RiskOverviewData["priorityAlerts"];
}) => {
  const t = useTranslations("overview.risk");
  const [open, setOpen] = useState(false);

  const rows = (
    <ul className="divide-border divide-y">
      {alerts.map((alert) => {
        const Icon = ALERT_ICON[alert.kind];
        return (
          <li key={alert.key} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-xl",
                alert.tier === 1
                  ? "bg-destructive/10 text-destructive"
                  : "bg-warning-soft text-warning",
              )}
            >
              <Icon className="size-5" />
            </span>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="text-foreground text-sm leading-snug font-semibold">{alert.title}</p>
              <p className="text-muted-foreground text-xs">{alert.detail}</p>
            </div>
            <StatusBadge tone={alert.tier === 1 ? "danger" : "warning"} className="shrink-0">
              {t(`tier.${alert.tier}`)}
            </StatusBadge>
          </li>
        );
      })}
    </ul>
  );

  // parent-child-card: thanh tiêu đề đỏ nhạt + các cảnh báo là hàng bên trong cùng một thẻ.
  return (
    <>
      <SectionCard
        mock
        headerTint="danger"
        titlePill="warning"
        title={t("alertsTitle")}
        subtitle={t("alertsSubtitle")}
        className="lg:col-span-6"
        headerRight={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
          >
            {t("viewAllAlerts")}
            <ArrowRight className="size-3.5" />
          </button>
        }
      >
        {rows}
      </SectionCard>

      <DetailSheet
        open={open}
        onOpenChange={setOpen}
        title={t("alertsTitle")}
        description={t("alertsSubtitle")}
      >
        {rows}
      </DetailSheet>
    </>
  );
};

export const RiskHistoryCard = ({ history }: { history: RiskOverviewData["history"] }) => {
  const t = useTranslations("overview.risk");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);

  const timeline = (
    <ul>
      {history.map((entry, idx) => (
        <li
          key={`${entry.date}-${entry.text}`}
          className="grid grid-cols-[5.25rem_1.5rem_1fr] gap-x-3 pb-4 last:pb-0"
        >
          <span className="text-muted-foreground pt-0.5 text-xs tabular-nums">
            {formatDisplayDate(entry.date)}
          </span>
          <span className="relative flex justify-center">
            <span className="bg-success flex size-5 items-center justify-center rounded-full text-white">
              <Check className="size-3" />
            </span>
            {idx < history.length - 1 && (
              <span aria-hidden className="bg-border absolute top-6 -bottom-4 w-px" />
            )}
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="text-foreground text-sm leading-snug font-medium">{entry.text}</p>
            <p className="text-muted-foreground text-xs">
              {entry.actor} · <span className="text-success font-semibold">{entry.outcome}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );

  // parent-child-card: thanh tiêu đề xanh lá nhạt + dòng thời gian bên trong cùng một thẻ.
  return (
    <>
      <SectionCard
        mock
        headerTint
        title={t("historyTitle")}
        subtitle={t("historySubtitle")}
        className="lg:col-span-6"
        headerRight={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
          >
            {tCommon("view")}
            <ArrowRight className="size-3.5" />
          </button>
        }
      >
        {timeline}
      </SectionCard>

      <DetailSheet
        open={open}
        onOpenChange={setOpen}
        title={t("historyTitle")}
        description={t("historySubtitle")}
      >
        {timeline}
      </DetailSheet>
    </>
  );
};
