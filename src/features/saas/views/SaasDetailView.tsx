"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Coins, Layers, Users, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  clampMonth,
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  OverviewGroup,
  Page,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  SaasContractSection,
  SaasCustomer360Section,
  SaasPnlSection,
  SaasProduct360Section,
} from "../components/SaasDetailSections";
import {
  SaasDetailSkeleton,
  SaasProduct360Skeleton,
} from "../components/skeletons/SaasDetailSkeleton";
import { saasQueries } from "../queries/saas.queries";

/**
 * 3.2 SaaS Detail – Chi tiết sản phẩm SaaS (`GET /api/v1/saas/products/{productId}/overview`):
 * 4 Section chuẩn BOD: Product 360° · Customer 360° · Finance 360° · Contract 360°.
 */
export const SaasDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const t = useTranslations("saas");
  const { can } = usePermissions();

  const canReadAll = can("Product.ReadAll");
  const canReadOne = can("Product.Read");

  const {
    params: periodParams,
    setParams: setPeriodParams,
    setPeriod,
    goToCurrent,
    stepPeriod,
    canStepNext,
  } = useDashboardSearchParams({
    allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
    defaultPeriod: "year",
  });

  const activeMonth = clampMonth(periodParams.month ?? getBusinessTodayParts().month);
  const queryPeriod = useMemo(
    () => ({
      periodType: (periodParams.period === "month" ? "Month" : "Year") as "Month" | "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
    }),
    [activeMonth, periodParams.period, periodParams.year],
  );

  const portfolioQuery = useQuery({
    ...saasQueries.portfolio(queryPeriod),
    enabled: canReadAll,
  });

  const portfolioProducts = useMemo(
    () => portfolioQuery.data?.products ?? [],
    [portfolioQuery.data?.products],
  );
  const isNumericId = /^\d+$/.test(id);
  const resolvedProductId = isNumericId
    ? id
    : portfolioProducts.length > 0
      ? String(portfolioProducts[0].id)
      : null;

  const overviewQuery = useQuery({
    ...saasQueries.productOverview(resolvedProductId ?? "", queryPeriod),
    enabled: Boolean(resolvedProductId) && canReadOne,
  });

  const switcherOptions = useMemo(
    () =>
      portfolioProducts.map((item) => ({
        value: String(item.id),
        label: item.name,
      })),
    [portfolioProducts],
  );

  const currentSelectValue = resolvedProductId ?? id;
  const activeIndex = switcherOptions.findIndex((opt) => opt.value === currentSelectValue);

  const goSibling = (offset: number) => {
    const target = switcherOptions[activeIndex + offset];
    if (target) router.push(PATHS.SAAS.DETAIL(target.value));
  };

  const overview = overviewQuery.data;
  const isLoading =
    (Boolean(resolvedProductId) && canReadOne && overviewQuery.isLoading) ||
    (!isNumericId && canReadAll && portfolioQuery.isLoading);
  const activeError =
    Boolean(resolvedProductId) && canReadOne ? overviewQuery.error : portfolioQuery.error;

  return (
    <Page
      title={overview?.product.name ?? switcherOptions[activeIndex]?.label ?? t("detail.pageTitle")}
      titleIcon={Layers}
      wrapBreadcrumb
      breadcrumb={[
        { label: t("detail.backToPortfolio"), href: PATHS.SAAS.ROOT },
        { label: overview?.product.name ?? id },
      ]}
      actions={
        <div
          data-actions-row
          className="flex w-full max-w-full min-w-0 flex-wrap items-center gap-2 lg:w-auto"
        >
          {switcherOptions.length > 0 && (
            <div className="flex max-w-full min-w-0 items-center gap-1.5">
              <FilterPillSelect
                icon={Layers}
                label={t("detail.productPicker")}
                value={currentSelectValue}
                selectedLabel={switcherOptions[activeIndex]?.label}
                options={switcherOptions}
                onChange={(nextId) => {
                  if (nextId && nextId !== currentSelectValue) {
                    router.push(PATHS.SAAS.DETAIL(nextId));
                  }
                }}
              />
              <div className="inline-flex shrink-0 items-center gap-1.5">
                <AppButton
                  variant="outline"
                  size="icon-lg"
                  aria-label={t("detail.prev")}
                  disabled={activeIndex <= 0}
                  onClick={() => goSibling(-1)}
                >
                  <ChevronLeft className="size-4" />
                </AppButton>
                <AppButton
                  variant="outline"
                  size="icon-lg"
                  aria-label={t("detail.next")}
                  disabled={activeIndex < 0 || activeIndex >= switcherOptions.length - 1}
                  onClick={() => goSibling(1)}
                >
                  <ChevronRight className="size-4" />
                </AppButton>
              </div>
            </div>
          )}

          <DashboardPeriodFilter
            variant="pill"
            hideLabel
            modes={MONTH_YEAR_PERIOD_VALUES}
            params={periodParams}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectMonth={(year, month) => void setPeriodParams({ year, month })}
            onSelectQuarter={(year, quarter) => void setPeriodParams({ year, quarter })}
            onSelectYear={(year) => void setPeriodParams({ year })}
            onGoCurrent={goToCurrent}
          />
        </div>
      }
    >
      {isLoading && <SaasDetailSkeleton showPackages={can("SaasCategory.ReadAll")} />}

      {!isLoading && Boolean(activeError) && (
        <ErrorState
          error={activeError}
          onRetry={() => {
            if (resolvedProductId && canReadOne) void overviewQuery.refetch();
            if (canReadAll) void portfolioQuery.refetch();
          }}
        />
      )}

      {!isLoading && !activeError && !overview && (
        <EmptyState
          title={t("detail.notFoundTitle")}
          description={t("detail.notFoundDescription")}
        />
      )}

      {!isLoading && !activeError && Boolean(overview) && (
        <div className="space-y-7">
          <OverviewGroup title={t("detail.sections.product360")} icon={Layers} tier="primary">
            {overviewQuery.isPlaceholderData ? (
              <SaasProduct360Skeleton showPackages={can("SaasCategory.ReadAll")} />
            ) : (
              <SaasProduct360Section overview={overview!} />
            )}
          </OverviewGroup>

          <OverviewGroup title={t("detail.sections.customer360")} icon={Users} tier="primary">
            <SaasCustomer360Section overview={overview!} />
          </OverviewGroup>

          <OverviewGroup title={t("detail.sections.pnl")} icon={Coins} tier="primary">
            <SaasPnlSection overview={overview!} />
          </OverviewGroup>

          <OverviewGroup title={t("detail.sections.cashflow")} icon={Wallet} tier="primary">
            <SaasContractSection overview={overview!} />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
