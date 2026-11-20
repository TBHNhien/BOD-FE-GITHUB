"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { parseAsString, useQueryState } from "nuqs";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DataListView, DataTable, FilterToolbar, TableSkeleton } from "@/shared/components";
import { AiAlertList } from "../components/AiAlertList";
import { AiSectionPage } from "../components/AiSectionPage";
import { AlertRulesCard } from "../components/AlertRulesCard";
import { ProductBudgetFormDrawer } from "../components/ProductBudgetFormDrawer";
import { buildPlanQuotaColumns, buildProductBudgetColumns } from "../configs/ai-usage.columns";
import { aiUsageQueries } from "../queries/ai-usage.queries";
import type { AiProductUsageRow } from "../types/ai-usage.type";
import { formatUsd } from "../utils/ai-usage.format";

export const AiBudgetView = () => {
  const t = useTranslations("ai");
  const tActions = useTranslations("ai.overBudgetActions");
  const tPlans = useTranslations("ai.plans");
  const tPlanActions = useTranslations("ai.planActions");
  const { can } = usePermissions();
  const [q, setQ] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [editing, setEditing] = useState<AiProductUsageRow | null>(null);
  const query = useQuery(aiUsageQueries.budgets({ q: q || undefined }));
  const data = query.data;

  const budgetColumns = useMemo(
    () =>
      buildProductBudgetColumns({
        tCol: (key) => t(`budgets.columns.${key}`),
        actionLabel: (action) => tActions(action),
        canEdit: can("AiAgent.Update"),
        editLabel: t("budgets.edit"),
        setBudgetLabel: t("budgets.setBudget"),
        onEdit: setEditing,
      }),
    [can, t, tActions],
  );

  const planColumns = useMemo(
    () =>
      buildPlanQuotaColumns({
        tCol: (key) => t(`budgets.planColumns.${key}`),
        planLabel: (plan) => tPlans(plan),
        quotaLabel: (row) =>
          row.quotaPeriod === "trial"
            ? t("budgets.quotaPerTrial", { value: formatUsd(row.quotaUsd) })
            : t("budgets.quotaPerMonth", { value: formatUsd(row.quotaUsd) }),
        actionLabel: (action) => tPlanActions(action),
        overQuotaLabel: (count) => t("budgets.overQuotaTenants", { count }),
      }),
    [t, tPlanActions, tPlans],
  );

  return (
    <AiSectionPage>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={!data}
        onRetry={() => void query.refetch()}
        loadingFallback={<TableSkeleton rows={8} showPagination={false} />}
        toolbar={
          <FilterToolbar
            searchValue={q}
            searchPlaceholder={t("filters.searchProduct")}
            onSearchChange={(next) => void setQ(next)}
          />
        }
      >
        {Boolean(data) && (
          <div className="space-y-7">
            <section className="space-y-3">
              <div>
                <h2 className="text-foreground text-base font-bold tracking-tight">
                  {t("budgets.productTitle", { month: data?.month ?? "" })}
                </h2>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  {t("budgets.forecastNote", {
                    elapsed: data?.daysElapsed ?? 0,
                    total: data?.daysInMonth ?? 0,
                  })}
                </p>
              </div>
              <DataTable
                data={data?.products}
                columns={budgetColumns}
                getRowId={(row) => row.productId}
                minWidthClassName="min-w-[1100px]"
              />
            </section>

            <section className="space-y-3">
              <div>
                <h2 className="text-foreground text-base font-bold tracking-tight">
                  {t("budgets.planTitle")}
                </h2>
                <p className="text-muted-foreground mt-0.5 text-xs">{t("budgets.planSubtitle")}</p>
              </div>
              <DataTable
                data={data?.plans}
                columns={planColumns}
                getRowId={(row) => row.plan}
                minWidthClassName="min-w-[760px]"
              />
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <AlertRulesCard rules={data?.alertRules ?? []} />
              <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
                <h2 className="text-foreground text-base font-bold tracking-tight">
                  {t("budgets.historyTitle")}
                </h2>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  {t("budgets.historySubtitle", { month: data?.month ?? "" })}
                </p>
                <div className="border-border mt-4 border-t">
                  <AiAlertList alerts={data?.alerts ?? []} />
                </div>
              </section>
            </div>
          </div>
        )}
      </DataListView>

      <ProductBudgetFormDrawer
        record={editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      />
    </AiSectionPage>
  );
};
