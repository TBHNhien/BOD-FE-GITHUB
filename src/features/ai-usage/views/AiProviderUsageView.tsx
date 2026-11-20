"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DataListView, DataTable, TableSkeleton } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { AiSectionPage } from "../components/AiSectionPage";
import { AiUsageFilterBar } from "../components/AiUsageFilterBar";
import { buildModelUsageColumns } from "../configs/ai-usage.columns";
import { useAiUsageSearchParams } from "../hooks/useAiUsageSearchParams";
import { aiUsageQueries } from "../queries/ai-usage.queries";
import { formatIsoDate, formatUsd, formatWholePercent } from "../utils/ai-usage.format";

export const AiProviderUsageView = () => {
  const t = useTranslations("ai");
  const { params, setParams, apiParams } = useAiUsageSearchParams();
  const query = useQuery(
    aiUsageQueries.providers({
      period: apiParams.period,
      stage: apiParams.stage,
      provider: apiParams.provider,
      q: apiParams.q,
    }),
  );
  const data = query.data;

  const columns = useMemo(
    () =>
      buildModelUsageColumns({
        tCol: (key) => t(`providers.columns.${key}`),
        usageLabel: (row) =>
          row.usageUnit === "minutes"
            ? t("providers.units.minutes", { value: formatNumber(row.usage) })
            : t("providers.units.millionTokens", { value: formatDecimal(row.usage) }),
      }),
    [t],
  );

  return (
    <AiSectionPage>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={!data || data.models.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<TableSkeleton rows={6} showPagination={false} />}
        toolbar={
          <AiUsageFilterBar
            params={params}
            setParams={setParams}
            fields={["stage", "provider"]}
            searchPlaceholder={t("filters.searchModel")}
          />
        }
      >
        {Boolean(data) && (
          <div className="space-y-5">
            <section className="border-border bg-card divide-border/70 grid grid-cols-1 divide-y rounded-2xl border shadow-2xs sm:grid-cols-2 sm:divide-x xl:grid-cols-4 xl:divide-y-0">
              {data?.providers.map((provider) => (
                <div key={provider.provider} className="px-6 py-4">
                  <p className="text-muted-foreground text-xs font-medium">{provider.provider}</p>
                  <p className="text-foreground mt-1 text-xl font-semibold tracking-tight tabular-nums">
                    {formatUsd(provider.cost)}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
                    {t("providers.providerHint", {
                      share: formatWholePercent(provider.sharePercent),
                      count: provider.modelCount,
                    })}
                  </p>
                </div>
              ))}
              <div className="px-6 py-4">
                <p className="text-muted-foreground text-xs font-medium">{t("providers.total")}</p>
                <p className="text-foreground mt-1 text-xl font-semibold tracking-tight tabular-nums">
                  {formatUsd(data?.totalCost)}
                </p>
                <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
                  {data && `${formatIsoDate(data.periodStart)} – ${formatIsoDate(data.periodEnd)}`}
                </p>
              </div>
            </section>

            <div className="space-y-2">
              <p className="text-muted-foreground px-1 text-xs">{t("providers.costNote")}</p>
              <DataTable
                data={data?.models}
                columns={columns}
                getRowId={(row) => `${row.provider}-${row.model}`}
                minWidthClassName="min-w-[1000px]"
              />
            </div>
          </div>
        )}
      </DataListView>
    </AiSectionPage>
  );
};
