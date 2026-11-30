"use client";

import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard, StatusBadge, type StatusTone } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData } from "../../types/hr.type";

const SEVERITY_TONE: Record<HrDashboardData["alerts"][number]["severity"], StatusTone> = {
  high: "danger",
  medium: "warning",
  info: "info",
};

const fmt = (value: number): string =>
  Number.isInteger(value) ? formatNumber(value) : formatDecimal(value);

export const HrAlertsCard = ({ alerts }: { alerts: HrDashboardData["alerts"] }) => {
  const t = useTranslations("overview.hr.alerts");

  return (
    <SectionCard mock title={t("title")}>
      <ul className="divide-border/70 divide-y">
        {alerts.map((alert) => {
          const Icon = alert.severity === "info" ? Info : AlertTriangle;
          return (
            <li key={alert.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <Icon className="text-warning mt-0.5 size-4 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-foreground text-sm font-semibold">{t(`${alert.code}.title`)}</p>
                <p className="text-muted-foreground text-xs leading-relaxed tabular-nums">
                  {t(`${alert.code}.detail`, { value: fmt(alert.value) })}
                </p>
              </div>
              <StatusBadge tone={SEVERITY_TONE[alert.severity]} dot>
                {t(`severity.${alert.severity}`)}
              </StatusBadge>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};

export const HrInsightsCard = ({ insights }: { insights: HrDashboardData["insights"] }) => {
  const t = useTranslations("overview.hr.insights");

  return (
    <SectionCard mock title={t("title")}>
      <ul className="divide-border/70 divide-y">
        {insights.map((insight) => (
          <li key={insight.code} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <CheckCircle2 className="text-success mt-0.5 size-4 shrink-0" />
            <p className="text-foreground text-sm tabular-nums">
              {t(insight.code, { value: fmt(insight.value) })}
            </p>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
