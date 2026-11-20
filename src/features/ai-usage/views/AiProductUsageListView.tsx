"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DataListView, DataTable, TableSkeleton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { AiSectionPage } from "../components/AiSectionPage";
import { AiUsageFilterBar } from "../components/AiUsageFilterBar";
import { ProductUsageMobileCards } from "../components/ProductUsageMobileCards";
import { buildProductUsageColumns } from "../configs/ai-usage.columns";
import { useAiUsageSearchParams } from "../hooks/useAiUsageSearchParams";
import { aiUsageQueries } from "../queries/ai-usage.queries";

export const AiProductUsageListView = () => {
  const t = useTranslations("ai");
  const router = useRouter();
  const { params, setParams, apiParams } = useAiUsageSearchParams();
  const query = useQuery(
    aiUsageQueries.products({ period: apiParams.period, stage: apiParams.stage, q: apiParams.q }),
  );
  const items = useMemo(() => query.data ?? [], [query.data]);
  const totalCost = items.reduce((acc, item) => acc + item.cost, 0);

  const columns = useMemo(
    () =>
      buildProductUsageColumns({
        tCol: (key) => t(`products.columns.${key}`),
        totalCost,
        detailLabel: t("products.viewDetail"),
      }),
    [t, totalCost],
  );

  return (
    <AiSectionPage>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<TableSkeleton rows={8} showPagination={false} />}
        toolbar={
          <AiUsageFilterBar
            params={params}
            setParams={setParams}
            fields={["stage"]}
            searchPlaceholder={t("filters.searchProduct")}
          />
        }
      >
        <p className="text-muted-foreground px-1 text-xs">{t("products.budgetNote")}</p>
        <div className="hidden md:block">
          <DataTable
            data={items}
            columns={columns}
            getRowId={(row) => row.productId}
            onRowClick={(row) => router.push(PATHS.AI.PRODUCT_DETAIL(row.productId))}
            minWidthClassName="min-w-[1180px]"
          />
        </div>
        <ProductUsageMobileCards items={items} />
      </DataListView>
    </AiSectionPage>
  );
};
