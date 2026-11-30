"use client";

import dayjs from "dayjs";
import { AlertTriangle, Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard, StatusBadge, TruncatedText, type StatusTone } from "@/shared/components";
import type { GeneralMockData, GeneralSeverity } from "../../types/general.type";

const SEVERITY_TONE: Record<GeneralSeverity, StatusTone> = {
  high: "danger",
  medium: "warning",
  info: "info",
};

export const GeneralActivitiesCard = ({
  activities,
}: {
  activities: GeneralMockData["activities"];
}) => {
  const t = useTranslations("overview.general.activities");

  return (
    <SectionCard mock title={t("title")}>
      <ul className="divide-border/70 divide-y">
        {activities.map((activity) => (
          <li key={activity.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0 flex-1">
              <TruncatedText
                text={activity.title}
                lines={1}
                className="text-foreground text-sm font-semibold"
              />
              <TruncatedText
                text={activity.detail}
                lines={1}
                className="text-muted-foreground text-xs"
              />
            </div>
            <time
              dateTime={activity.occurredAt}
              className="text-muted-foreground shrink-0 text-xs tabular-nums"
            >
              {dayjs(activity.occurredAt).format("DD/MM HH:mm")}
            </time>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export const GeneralAlertsCard = ({ alerts }: { alerts: GeneralMockData["alerts"] }) => {
  const t = useTranslations("overview.general.alerts");

  return (
    <SectionCard mock title={`${t("title")} (${alerts.length})`}>
      <ul className="divide-border/70 divide-y">
        {alerts.map((alert) => {
          const Icon = alert.severity === "info" ? Info : AlertTriangle;
          return (
            <li key={alert.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <Icon className="text-warning mt-0.5 size-4 shrink-0" />
              <div className="min-w-0 flex-1">
                <TruncatedText
                  text={alert.title}
                  lines={2}
                  className="text-foreground text-sm font-semibold"
                />
                <TruncatedText
                  text={alert.detail}
                  lines={1}
                  className="text-muted-foreground text-xs"
                />
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <StatusBadge tone={SEVERITY_TONE[alert.severity]} dot>
                  {t(`severity.${alert.severity}`)}
                </StatusBadge>
                <span className="text-muted-foreground text-xs">{t(`tag.${alert.tag}`)}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
