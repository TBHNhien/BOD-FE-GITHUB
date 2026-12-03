"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, LayoutDashboard } from "lucide-react";
import { useTranslations } from "next-intl";
import { ErrorState, SectionCard, Skeleton, TruncatedText } from "@/shared/components";
import { projectQueries } from "../queries/project.queries";
import type { ProjectOverview } from "../types/project-dossier.type";
import { moneyOrDash } from "../utils/project-dossier.utils";
import { DEFAULT_CURRENCY } from "../utils/project.money";

const MetricItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col items-start">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd className="text-foreground text-lg font-bold tabular-nums">{value}</dd>
  </div>
);

export const ProjectOverviewCard = ({ projectId }: { projectId: string }) => {
  const t = useTranslations("projects.overview");
  const query = useQuery(projectQueries.overview(projectId));

  if (query.isPending) {
    return <Skeleton className="h-72 w-full rounded-2xl" />;
  }

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const overview: ProjectOverview = query.data;
  const currency = overview.terms?.currency ?? DEFAULT_CURRENCY;
  const finance = overview.latestFinance;
  const warnings = overview.warnings ?? [];

  return (
    <SectionCard titleIcon={LayoutDashboard} title={t("title")}>
      <div className="space-y-5">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricItem
            label={t("metrics.contractValue")}
            value={moneyOrDash(overview.terms?.contractValue ?? null, currency)}
          />
          <MetricItem
            label={t("metrics.acceptedAmount")}
            value={moneyOrDash(overview.acceptedAmount, currency)}
          />
          <MetricItem
            label={t("metrics.recognizedRevenue")}
            value={moneyOrDash(finance?.recognizedRevenueCumulative ?? null, currency)}
          />
          <MetricItem
            label={t("metrics.actualCost")}
            value={moneyOrDash(finance?.actualCostCumulative ?? null, currency)}
          />
          <MetricItem
            label={t("metrics.remainingCost")}
            value={moneyOrDash(finance?.estimatedRemainingCost ?? null, currency)}
          />
          <MetricItem
            label={t("metrics.received")}
            value={moneyOrDash(finance?.receivedAmountCumulative ?? null, currency)}
          />
          <MetricItem
            label={t("metrics.paid")}
            value={moneyOrDash(finance?.paidCostCumulative ?? null, currency)}
          />
          <MetricItem
            label={t("metrics.forecastPnL")}
            value={moneyOrDash(overview.currentForecastPnL, currency)}
          />
        </dl>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="border-border rounded-2xl border px-4 py-3">
            <p className="text-muted-foreground text-xs">{t("counts.addenda")}</p>
            <p className="text-foreground text-xl font-bold tabular-nums">
              {overview.addendumCount}
            </p>
          </div>
          <div className="border-border rounded-2xl border px-4 py-3">
            <p className="text-muted-foreground text-xs">{t("counts.sows")}</p>
            <p className="text-foreground text-xl font-bold tabular-nums">{overview.sowCount}</p>
          </div>
          <div className="border-border rounded-2xl border px-4 py-3">
            <p className="text-muted-foreground text-xs">{t("counts.acceptances")}</p>
            <p className="text-foreground text-xl font-bold tabular-nums">
              {overview.acceptanceCount}
            </p>
          </div>
          <div className="border-border rounded-2xl border px-4 py-3">
            <p className="text-muted-foreground text-xs">{t("counts.pendingSignature")}</p>
            <p className="text-foreground text-xl font-bold tabular-nums">
              {overview.pendingSignatureCount}
            </p>
          </div>
        </div>

        <div className="border-border rounded-2xl border px-4 py-3">
          <p className="text-muted-foreground text-xs">{t("metrics.allocated")}</p>
          <p className="text-foreground text-sm font-semibold tabular-nums">
            {moneyOrDash(overview.knownAllocatedValue, currency)}
            {overview.allocationComplete ? ` · ${t("allocationComplete")}` : ""}
          </p>
        </div>

        {warnings.length > 0 ? (
          <ul className="space-y-2">
            {warnings.map((warning) => (
              <li
                key={warning}
                className="border-warning/50 bg-warning-soft/40 flex items-start gap-2 rounded-xl border px-3 py-2"
              >
                <AlertTriangle className="text-warning mt-0.5 size-4 shrink-0" aria-hidden />
                <TruncatedText text={warning} lines={2} className="text-foreground text-xs" />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </SectionCard>
  );
};
