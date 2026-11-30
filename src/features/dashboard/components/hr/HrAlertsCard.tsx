"use client";

import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard, StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData } from "../../types/hr.type";

const SEVERITY_TONE: Record<HrDashboardData["alerts"][number]["severity"], StatusTone> = {
  high: "danger",
  medium: "warning",
  info: "info",
};

const fmt = (value: number): string =>
  Number.isInteger(value) ? formatNumber(value) : formatDecimal(value);

export const HrAlertsCard = ({
  alerts,
  className,
}: {
  alerts: HrDashboardData["alerts"];
  className?: string;
}) => {
  const t = useTranslations("overview.hr.alerts");

  return (
    <SectionCard mock titlePill="warning" title={t("title")} className={className}>
      <ul className="divide-border/70 divide-y">
        {alerts.map((alert) => {
          const Icon = alert.severity === "info" ? Info : AlertTriangle;
          return (
            <li key={alert.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <span
                className={cn(
                  "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                  alert.severity === "info"
                    ? "bg-(--chart-4)/15 text-(--chart-4)"
                    : "bg-warning-soft text-warning",
                )}
              >
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <p className="text-foreground text-sm font-semibold">
                    {t(`${alert.code}.title`)}
                  </p>
                  <StatusBadge tone={SEVERITY_TONE[alert.severity]}>
                    {t(`${alert.code}.badge`, { value: fmt(alert.value) })}
                  </StatusBadge>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed tabular-nums">
                  {t(`${alert.code}.detail`)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};

export const HrInsightsCard = ({
  insights,
  className,
}: {
  insights: HrDashboardData["insights"];
  className?: string;
}) => {
  const t = useTranslations("overview.hr.insights");

  return (
    <SectionCard mock title={t("title")} className={className}>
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
