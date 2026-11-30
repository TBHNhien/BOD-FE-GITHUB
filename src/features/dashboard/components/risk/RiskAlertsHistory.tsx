"use client";

import { useTranslations } from "next-intl";
import { SectionCard, StatusBadge } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { RiskOverviewData } from "../../types/risk.type";

export const RiskPriorityAlertsCard = ({
  alerts,
}: {
  alerts: RiskOverviewData["priorityAlerts"];
}) => {
  const t = useTranslations("overview.risk");

  return (
    <SectionCard
      mock
      title={t("alertsTitle")}
      subtitle={t("alertsSubtitle")}
      className="lg:col-span-6"
    >
      <ul className="divide-border divide-y">
        {alerts.map((alert) => (
          <li
            key={alert.key}
            className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="text-foreground text-sm leading-snug font-semibold">{alert.title}</p>
              <p className="text-muted-foreground text-xs">{alert.detail}</p>
            </div>
            <StatusBadge tone={alert.tier === 1 ? "danger" : "warning"} className="shrink-0">
              {t(`tier.${alert.tier}`)}
            </StatusBadge>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export const RiskHistoryCard = ({ history }: { history: RiskOverviewData["history"] }) => {
  const t = useTranslations("overview.risk");

  return (
    <SectionCard
      mock
      title={t("historyTitle")}
      subtitle={t("historySubtitle")}
      className="lg:col-span-6"
    >
      <ul className="divide-border divide-y">
        {history.map((entry) => (
          <li
            key={`${entry.date}-${entry.text}`}
            className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="text-muted-foreground text-xs tabular-nums">
              {formatDisplayDate(entry.date)}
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
    </SectionCard>
  );
};
