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
import { productQueries, type ProductAnalyticsItem, type ProductRecord } from "@/features/products";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DashboardSkeleton,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  OverviewGroup,
  Page,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  SaasCashflowSection,
  SaasCustomer360Section,
  SaasPnlSection,
  SaasProduct360Section,
} from "../components/SaasDetailSections";
import { saasQueries } from "../queries/saas.queries";
import type { SaasProductItem, SaasProductStatus } from "../saas.mock";

const BILLION = 1_000_000_000;
const DEFAULT_MOCK_ID = "crm-callcenter";
const EMPTY_REAL_ITEMS: readonly ProductAnalyticsItem[] = [];
const EMPTY_MOCK_PRODUCTS: readonly SaasProductItem[] = [];

const mapBeProductStatus = (raw: string): SaasProductStatus => {
  const upper = raw.toUpperCase();
  if (upper.includes("DEV") || upper.includes("DRAFT") || upper.includes("PLAN")) {
    return "developing";
  }
  if (upper.includes("DEPLOY") || upper.includes("BETA") || upper.includes("PILOT")) {
    return "deploying";
  }
  return "active";
};

/**
 * 3.2 SaaS Detail – Chi tiết sản phẩm SaaS:
 * - Bỏ giao diện 8 tab ẩn cũ, hiển thị trực tiếp 4 Section chuẩn BOD:
 *   1. Product 360°
 *   2. Customer 360° (Group KH → Hồ sơ Customer 360°)
 *   3. P&L
 *   4. Dòng tiền (Thực thu / Thực chi + Hồ sơ chứng từ PDF)
 * - Bộ lọc Tháng – Năm thống nhất (không có so sánh năm).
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

  const analyticsQuery = useQuery({
    ...productQueries.analytics({
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
    }),
    enabled: canReadAll,
  });

  const realItems = analyticsQuery.data?.products ?? EMPTY_REAL_ITEMS;
  const isNumericId = /^\d+$/.test(id);

  let resolvedRealId: string | null = null;
  if (isNumericId) {
    resolvedRealId = id;
  } else if (id === DEFAULT_MOCK_ID && realItems.length > 0) {
    resolvedRealId = String(realItems[0].id);
  }

  const realDetailQuery = useQuery({
    ...productQueries.detail(resolvedRealId ?? ""),
    enabled: Boolean(resolvedRealId) && canReadOne,
  });

  const mockQuery = useQuery(saasQueries.mock());
  const mockProducts = mockQuery.data?.products ?? EMPTY_MOCK_PRODUCTS;

  const product: SaasProductItem | undefined = useMemo(() => {
    if (mockProducts.length === 0) return undefined;

    if (!resolvedRealId) {
      return mockProducts.find((item) => item.id === id);
    }

    const realRecord: ProductRecord | undefined = realDetailQuery.data;
    const analyticsItem: ProductAnalyticsItem | undefined = realItems.find(
      (x) => String(x.id) === resolvedRealId,
    );

    const templateIndex = realItems.findIndex((x) => String(x.id) === resolvedRealId);
    const template = mockProducts[(templateIndex >= 0 ? templateIndex : 0) % mockProducts.length];

    if (!realRecord && !analyticsItem) return template;

    const code = realRecord?.code ?? analyticsItem?.code ?? template.code;
    const name = realRecord?.name ?? analyticsItem?.name ?? template.name;
    const description =
      realRecord?.description ?? analyticsItem?.description ?? template.description;
    const rawStatus = realRecord?.status ?? analyticsItem?.status ?? "ACTIVE";
    const pricingModel =
      realRecord?.pricingModel ?? analyticsItem?.pricingModel ?? template.pricingModel;
    const industries = realRecord?.industries ?? analyticsItem?.industries ?? [];
    const group = industries[0]?.name ?? template.group;

    const realRevBillion =
      analyticsItem && analyticsItem.contractRevenue > 0
        ? Math.round((analyticsItem.contractRevenue / BILLION) * 100) / 100
        : template.revenueBillion;
    const mrrMillion = Math.max(10, Math.round(((realRevBillion * 1000) / 12) * 10) / 10);

    const industryMix =
      industries.length > 0
        ? industries.map((ind, idx, arr) => ({
            label: ind.name,
            value:
              idx === arr.length - 1
                ? 100 - Math.floor(100 / arr.length) * (arr.length - 1)
                : Math.floor(100 / arr.length),
          }))
        : template.industryMix;

    return {
      ...template,
      id: resolvedRealId,
      code,
      name,
      description,
      group,
      status: mapBeProductStatus(rawStatus),
      pricingModel,
      revenueBillion: realRevBillion,
      arrBillion: realRevBillion,
      mrrMillion,
      industryMix,
      pnl: {
        ...template.pnl,
        revenueBillion: realRevBillion,
        directCostBillion: Math.round(realRevBillion * 0.4 * 100) / 100,
        opexBillion: Math.round(realRevBillion * 0.21 * 100) / 100,
        profitBillion: Math.round(realRevBillion * 0.39 * 100) / 100,
      },
      isRealProduct: true,
    };
  }, [mockProducts, resolvedRealId, id, realDetailQuery.data, realItems]);

  const switcherOptions = useMemo(() => {
    if (realItems.length > 0) {
      return realItems.map((item) => ({
        value: String(item.id),
        label: `${item.code} – ${item.name}`,
      }));
    }
    return mockProducts.map((item) => ({
      value: item.id,
      label: item.name,
    }));
  }, [realItems, mockProducts]);

  const currentSelectValue = resolvedRealId ?? id;
  const activeIndex = switcherOptions.findIndex((opt) => opt.value === currentSelectValue);

  const goSibling = (offset: number) => {
    const target = switcherOptions[activeIndex + offset];
    if (target) router.push(PATHS.SAAS.DETAIL(target.value));
  };

  const isLoading =
    mockQuery.isLoading ||
    (Boolean(resolvedRealId) && canReadOne && realDetailQuery.isLoading) ||
    (!isNumericId && id === DEFAULT_MOCK_ID && canReadAll && analyticsQuery.isLoading);

  const activeError =
    Boolean(resolvedRealId) && canReadOne ? realDetailQuery.error : mockQuery.error;

  const periodScale = periodParams.period === "month" ? 1 / 12 : 1;

  return (
    <Page
      title={t("detail.pageTitle")}
      titleIcon={Layers}
      breadcrumb={[
        { label: t("detail.backToPortfolio"), href: PATHS.SAAS.ROOT },
        { label: product?.name ?? id },
      ]}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {switcherOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <FilterPillSelect
                icon={Layers}
                label={t("detail.productPicker")}
                value={currentSelectValue}
                options={switcherOptions}
                onChange={(nextId) => {
                  if (nextId && nextId !== currentSelectValue) {
                    router.push(PATHS.SAAS.DETAIL(nextId));
                  }
                }}
              />
              <div className="inline-flex items-center gap-1.5">
                <AppButton
                  variant="outline"
                  size="icon"
                  aria-label={t("detail.prev")}
                  disabled={activeIndex <= 0}
                  onClick={() => goSibling(-1)}
                >
                  <ChevronLeft className="size-4" />
                </AppButton>
                <AppButton
                  variant="outline"
                  size="icon"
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
      {isLoading && <DashboardSkeleton />}

      {!isLoading && Boolean(activeError) && (
        <ErrorState
          error={activeError}
          onRetry={() => {
            void mockQuery.refetch();
            if (resolvedRealId && canReadOne) void realDetailQuery.refetch();
          }}
        />
      )}

      {!isLoading && !activeError && !product && (
        <EmptyState
          title={t("detail.notFoundTitle")}
          description={t("detail.notFoundDescription")}
        />
      )}

      {!isLoading && !activeError && Boolean(product) && (
        <div className="space-y-7">
          {/* Section 1: Product 360° */}
          <OverviewGroup title={t("detail.sections.product360")} icon={Layers} tier="primary">
            <SaasProduct360Section product={product!} periodScale={periodScale} />
          </OverviewGroup>

          {/* Section 2: Customer 360° */}
          <OverviewGroup title={t("detail.sections.customer360")} icon={Users} tier="primary">
            <SaasCustomer360Section product={product!} />
          </OverviewGroup>

          {/* Section 3: P&L */}
          <OverviewGroup title={t("detail.sections.pnl")} icon={Coins} tier="primary">
            <SaasPnlSection product={product!} periodScale={periodScale} />
          </OverviewGroup>

          {/* Section 4: Dòng tiền */}
          <OverviewGroup title={t("detail.sections.cashflow")} icon={Wallet} tier="primary">
            <SaasCashflowSection
              product={product!}
              periodScale={periodScale}
              year={periodParams.year}
            />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
