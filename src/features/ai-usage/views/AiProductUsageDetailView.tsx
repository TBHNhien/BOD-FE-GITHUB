"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataTable,
  DetailFormSkeleton,
  EmptyState,
  ErrorState,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { BudgetStatusBadge } from "../components/AiBadges";
import { AiSectionPage } from "../components/AiSectionPage";
import { AiUsageFilterBar } from "../components/AiUsageFilterBar";
import { ProductBudgetFormDrawer } from "../components/ProductBudgetFormDrawer";
import { StageCostBreakdown } from "../components/StageCostBreakdown";
import { AI_BUDGET_NEAR_PERCENT } from "../constants/ai-usage.constants";
import { buildTenantUsageColumns } from "../configs/ai-usage.columns";
import { useAiUsageSearchParams } from "../hooks/useAiUsageSearchParams";
import { aiUsageQueries } from "../queries/ai-usage.queries";
import type { AiProductUsageRow } from "../types/ai-usage.type";
import {
  formatIsoDate,
  formatPercent,
  formatUsd,
  formatWholePercent,
  percentChange,
} from "../utils/ai-usage.format";

export const AiProductUsageDetailView = ({ productId }: { productId: string }) => {
  const t = useTranslations("ai");
  const tPlans = useTranslations("ai.plans");
  const tActions = useTranslations("ai.overBudgetActions");
  const { params, setParams, apiParams } = useAiUsageSearchParams();
  const [editing, setEditing] = useState<AiProductUsageRow | null>(null);
  const query = useQuery(
    aiUsageQueries.productDetail(productId, {
      period: apiParams.period,
      stage: apiParams.stage,
      q: apiParams.q,
    }),
  );
  const data = query.data;

  const tenantColumns = useMemo(
    () =>
      buildTenantUsageColumns({
        tCol: (key) => t(`productDetail.tenantColumns.${key}`),
        planLabel: (plan) => tPlans(plan),
        quotaStatusLabel: (percent) => {
          if (percent >= 100) return { label: t("quotaStatus.over"), tone: "danger" };
          if (percent >= AI_BUDGET_NEAR_PERCENT)
            return { label: t("quotaStatus.near"), tone: "warning" };
          return { label: t("quotaStatus.within"), tone: "success" };
        },
      }),
    [t, tPlans],
  );

  const breadcrumb = [
    { label: t("title"), href: PATHS.AI.ROOT },
    { label: t("tabs.products"), href: PATHS.AI.PRODUCTS },
    { label: data?.product.name ?? productId },
  ];

  const renderBody = () => {
    if (query.isLoading) return <DetailFormSkeleton />;
    if (query.error || !data) {
      return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
    }

    const { product } = data;
    const change = percentChange(product.cost, product.previousCost);
    const stats = [
      {
        key: "cost",
        label: t("productDetail.stats.cost"),
        value: formatUsd(product.cost),
        hint:
          change === null
            ? t("kpi.vsPreviousPeriod")
            : `${formatSignedPercent(change)} ${t("kpi.vsPreviousPeriod")}`,
        hintTone: change !== null && change > 0 ? "text-destructive" : "text-muted-foreground",
      },
      {
        key: "requests",
        label: t("productDetail.stats.requests"),
        value: formatNumber(product.requests),
        hint: t("productDetail.stats.tokens", { value: formatDecimal(product.tokensMillion) }),
        hintTone: "text-muted-foreground",
      },
      {
        key: "success",
        label: t("productDetail.stats.successRate"),
        value: product.successRate === null ? "—" : formatPercent(product.successRate),
        hint: t("productDetail.stats.period", {
          from: formatIsoDate(data.periodStart),
          to: formatIsoDate(data.periodEnd),
        }),
        hintTone: "text-muted-foreground",
      },
      {
        key: "budget",
        label: t("productDetail.stats.monthBudget"),
        value:
          product.budgetUsedPercent === null ? "—" : formatWholePercent(product.budgetUsedPercent),
        hint:
          product.monthlyBudget === null
            ? t("budgetStatus.noBudget")
            : t("productDetail.stats.budgetHint", {
                used: formatUsd(product.monthToDateCost),
                budget: formatUsd(product.monthlyBudget),
                forecast: formatUsd(product.forecastMonthCost),
              }),
        hintTone: "text-muted-foreground",
      },
    ];

    return (
      <div className="space-y-5">
        <section className="border-border bg-card rounded-2xl border shadow-2xs">
          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
            <div>
              <h2 className="text-foreground text-base font-bold tracking-tight">{product.name}</h2>
              <p className="text-muted-foreground text-xs">{product.description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <BudgetStatusBadge status={product.budgetStatus} />
              <span className="text-muted-foreground text-xs">
                {t("productDetail.overBudgetAction", {
                  action: tActions(product.overBudgetAction),
                })}
              </span>
            </div>
          </div>
          <div className="divide-border/70 grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-x xl:grid-cols-4 xl:divide-y-0">
            {stats.map((stat) => (
              <div key={stat.key} className="px-6 py-4">
                <p className="text-muted-foreground text-xs font-medium">{stat.label}</p>
                <p className="text-foreground mt-1 text-xl font-semibold tracking-tight tabular-nums">
                  {stat.value}
                </p>
                <p className={cn("mt-0.5 text-xs tabular-nums", stat.hintTone)}>{stat.hint}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
            <h2 className="text-foreground text-base font-bold tracking-tight">
              {t("productDetail.models.title")}
            </h2>
            <p className="text-muted-foreground mt-0.5 text-xs">
              {t("productDetail.models.subtitle")}
            </p>
            <ul className="divide-border/70 border-border mt-4 divide-y border-t">
              {data.models.map((model) => (
                <li
                  key={`${model.provider}-${model.model}`}
                  className="grid grid-cols-[minmax(9rem,13rem)_1fr_4.5rem_3rem] items-center gap-3 py-2.5 text-sm tabular-nums"
                >
                  <span className="text-foreground">
                    <span className="font-semibold">{model.provider}</span> · {model.model}
                  </span>
                  <span className="bg-muted h-2 overflow-hidden rounded-full">
                    <span
                      className="bg-chart-1 block h-full rounded-full"
                      style={{ width: `${model.sharePercent}%` }}
                    />
                  </span>
                  <span className="text-foreground text-right font-semibold">
                    {formatUsd(model.cost)}
                  </span>
                  <span className="text-muted-foreground text-right text-xs">
                    {formatWholePercent(model.sharePercent)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
            <StageCostBreakdown costByStage={product.costByStage} />
          </section>
        </div>

        <section className="space-y-3">
          <div>
            <h2 className="text-foreground text-base font-bold tracking-tight">
              {t("productDetail.tenants.title")}
            </h2>
            <p className="text-muted-foreground mt-0.5 text-xs">
              {t("productDetail.tenants.subtitle")}
            </p>
          </div>
          {data.tenants.length === 0 ? (
            <EmptyState />
          ) : (
            <DataTable
              data={data.tenants}
              columns={tenantColumns}
              getRowId={(row) => row.tenantId}
              minWidthClassName="min-w-[1040px]"
            />
          )}
        </section>
      </div>
    );
  };

  return (
    <AiSectionPage
      breadcrumb={breadcrumb}
      actions={
        Boolean(data) && (
          <Can policy="AiAgent.Update">
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Wallet className="size-4" />}
              onClick={() => setEditing(data?.product ?? null)}
            >
              {t("productDetail.editBudget")}
            </AppButton>
          </Can>
        )
      }
    >
      <AiUsageFilterBar
        params={params}
        setParams={setParams}
        fields={["stage"]}
        searchPlaceholder={t("filters.searchTenant")}
      />
      {renderBody()}
      <ProductBudgetFormDrawer
        record={editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      />
    </AiSectionPage>
  );
};
