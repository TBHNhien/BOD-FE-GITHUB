"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { DashboardPeriodFilter } from "@/features/dashboard";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, ErrorState, FilterDrawer, FilterToolbar, Page } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { ProductFilterFields } from "../components/ProductFilterFields";
import { ProductAiTrendCard } from "../components/analytics/ProductAiTrendCard";
import { ProductAnalyticsKpiCards } from "../components/analytics/ProductAnalyticsKpiCards";
import { ProductAnalyticsSkeleton } from "../components/analytics/ProductAnalyticsSkeleton";
import { ProductBreakdownGrid } from "../components/analytics/ProductBreakdownGrid";
import { ProductComparisonChart } from "../components/analytics/ProductComparisonChart";
import { useProductAnalyticsSearchParams } from "../hooks/useProductAnalyticsSearchParams";
import { productQueries } from "../queries/product.queries";
import type { ProductFilterDraft, ProductOwnerOptionsResult } from "../types/product.type";

const EMPTY_DRAFT: ProductFilterDraft = {
  status: "",
  pricingModel: "",
  ownerUserId: "",
  industryId: "",
};

export const ProductListView = () => {
  const router = useRouter();
  const tProducts = useTranslations("products");
  const { can } = usePermissions();
  const canReadDetail = can("Product.Read");

  const {
    params,
    periodParams,
    analyticsParams,
    activeFilterCount,
    setParams,
    setPeriod,
    goToCurrent,
    stepPeriod,
    canStepNext,
  } = useProductAnalyticsSearchParams();

  const analyticsQuery = useQuery(productQueries.analytics(analyticsParams));
  const lookupsQuery = useQuery(productQueries.lookups());

  const [isFilterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState<ProductFilterDraft>(EMPTY_DRAFT);

  const hasActiveDraft = Boolean(
    draft.status || draft.pricingModel || draft.ownerUserId || draft.industryId,
  );

  const openFilterDrawer = () => {
    setDraft({
      status: params.status,
      pricingModel: params.pricingModel,
      ownerUserId: params.ownerUserId,
      industryId: params.industryId,
    });
    setFilterOpen(true);
  };

  const applyFilterDraft = () => {
    void setParams({
      status: draft.status,
      pricingModel: draft.pricingModel,
      ownerUserId: draft.ownerUserId,
      industryId: draft.industryId,
    });
  };

  const clearFilterDraft = () => {
    setDraft(EMPTY_DRAFT);
    void setParams({
      status: "",
      pricingModel: "",
      ownerUserId: "",
      industryId: "",
    });
  };

  const ownersData: ProductOwnerOptionsResult | undefined = lookupsQuery.data
    ? {
        canListUsers: true,
        items: lookupsQuery.data.owners.map((owner) => ({
          id: owner.id,
          fullName: owner.fullName,
          email: "",
          username: "",
        })),
      }
    : undefined;

  const industryOptions = lookupsQuery.data?.industries ?? [];
  const data = analyticsQuery.data;

  const createAction = (
    <Can policy="Product.Create">
      <AppButton
        leftIcon={<Plus className="size-4" />}
        onClick={() => router.push(PATHS.PRODUCTS.CREATE)}
      >
        {tProducts("createButton")}
      </AppButton>
    </Can>
  );

  return (
    <Page
      title={tProducts("title")}
      subtitle={tProducts("analytics.subtitle")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <DashboardPeriodFilter
            params={periodParams}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
          {createAction}
        </div>
      }
    >
      <div className="space-y-6">
        <FilterToolbar
          searchValue={params.search}
          onSearchChange={(search) => void setParams({ search })}
          activeFilterCount={activeFilterCount}
          onOpenFilter={openFilterDrawer}
        />

        {analyticsQuery.isLoading && <ProductAnalyticsSkeleton />}

        {!analyticsQuery.isLoading && Boolean(analyticsQuery.error) && (
          <ErrorState error={analyticsQuery.error} onRetry={() => void analyticsQuery.refetch()} />
        )}

        {!analyticsQuery.isLoading && !analyticsQuery.error && Boolean(data) && (
          <div className="space-y-6">
            <ProductAnalyticsKpiCards summary={data!.summary} />

            <ProductComparisonChart
              products={data!.products}
              trend={data!.productAiTrend}
              topAiTasks={data!.topAiTasks}
              periodLabel={data!.periodInfo.displayText}
              canReadDetail={canReadDetail}
              onSelectProduct={(id) => router.push(PATHS.PRODUCTS.DETAIL(id))}
              emptyAction={createAction}
            />

            <ProductAiTrendCard trend={data!.productAiTrend} />

            <ProductBreakdownGrid
              industryBreakdown={data!.industryBreakdown}
              aiModelBreakdown={data!.aiModelBreakdown}
              topAiTasks={data!.topAiTasks}
              canReadDetail={canReadDetail}
              onOpenProductAi={(productId) =>
                router.push(`${PATHS.PRODUCTS.DETAIL(productId)}?tab=ai`)
              }
            />
          </div>
        )}
      </div>

      <FilterDrawer
        open={isFilterOpen}
        onOpenChange={setFilterOpen}
        hasActiveDraft={hasActiveDraft}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <ProductFilterFields
          values={draft}
          ownersData={ownersData}
          industryOptions={industryOptions}
          canFilterIndustry={industryOptions.length > 0}
          onChange={setDraft}
        />
      </FilterDrawer>
    </Page>
  );
};
