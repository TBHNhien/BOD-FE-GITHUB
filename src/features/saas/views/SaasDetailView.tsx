"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  BarChart3,
  Building2,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  ExternalLink,
  FileText,
  FolderOpen,
  Gauge,
  GitBranch,
  HeartHandshake,
  Layers,
  Package,
  Percent,
  PieChart,
  ShieldCheck,
  Star,
  TrendingUp,
  UserPlus,
  Users,
  UserX,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ComboChart,
  DetailFormSkeleton,
  DonutChart,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  Page,
  SectionCard,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  toast,
  TruncatedText,
} from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { SaasDonutLegend } from "../components/SaasDonutLegend";
import type { SaasDonutLegendItem } from "../components/SaasDonutLegend";
import { SaasKpiCard } from "../components/SaasKpiCard";
import { SaasProductIcon } from "../components/SaasProductIcon";
import { saasQueries } from "../queries/saas.queries";
import type { SaasProductItem, SaasProductStatus, SaasShareItem } from "../saas.mock";

const DETAIL_TABS = [
  "overview",
  "product",
  "customer",
  "pnl",
  "contracts",
  "usage",
  "roadmap",
  "documents",
] as const;

type DetailTab = (typeof DETAIL_TABS)[number];

const PNL_YEARS = ["2026", "2025"] as const;
type PnlYear = (typeof PNL_YEARS)[number];

const TAB_ICONS: Record<DetailTab, LucideIcon> = {
  overview: BarChart3,
  product: Layers,
  customer: Users,
  pnl: CircleDollarSign,
  contracts: FileText,
  usage: Activity,
  roadmap: GitBranch,
  documents: FolderOpen,
};

const isDetailTab = (value: string): value is DetailTab =>
  (DETAIL_TABS as readonly string[]).includes(value);

const isPnlYear = (value: string): value is PnlYear =>
  (PNL_YEARS as readonly string[]).includes(value);

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-3)",
  "var(--chart-5)",
  "var(--chart-2)",
] as const;

const STATUS_TONE: Record<SaasProductStatus, StatusTone> = {
  active: "success",
  deploying: "warning",
  developing: "info",
};

const ROADMAP_TONE: Record<"released" | "inProgress" | "planned", StatusTone> = {
  released: "success",
  inProgress: "warning",
  planned: "info",
};

const MONTH_LABELS = Array.from({ length: 12 }, (_, idx) => `T${idx + 1}`);

const toSegments = (
  items: readonly SaasShareItem[],
  formatDisplay?: (item: SaasShareItem) => string,
): SaasDonutLegendItem[] =>
  items.map((item, index) => ({
    label: item.label,
    value: item.value,
    color: CHART_COLORS[index % CHART_COLORS.length],
    displayValue: formatDisplay?.(item),
  }));

interface KeyValueRow {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  iconClassName?: string;
  highlight?: boolean;
}

const KeyValueList = ({ rows }: { rows: readonly KeyValueRow[] }) => (
  <dl className="divide-border/70 divide-y text-sm">
    {rows.map((row) => {
      const RowIcon = row.icon;
      return (
        <div
          key={row.label}
          className={cn(
            "flex items-baseline justify-between gap-2 py-2.5 first:pt-0 last:pb-0",
            row.highlight && "bg-success-soft/60 -mx-2 items-center rounded-lg px-2 py-2!",
          )}
        >
          <dt
            className={cn(
              "inline-flex min-w-0 flex-1 items-center gap-2",
              row.highlight ? "text-success font-bold" : "text-muted-foreground",
            )}
          >
            {Boolean(RowIcon) && RowIcon && (
              <RowIcon aria-hidden className={cn("size-4 shrink-0", row.iconClassName)} />
            )}
            <TruncatedText text={row.label} lines={1} />
          </dt>
          <dd
            className={cn(
              "max-w-1/2 min-w-0 text-right wrap-break-word tabular-nums",
              row.highlight ? "text-success font-bold" : "text-foreground font-semibold",
            )}
          >
            {row.value}
          </dd>
        </div>
      );
    })}
  </dl>
);

export const SaasDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const t = useTranslations("saas");
  const { can } = usePermissions();
  const canList = can("Product.ReadAll");

  const [pnlYear, setPnlYear] = useState<PnlYear>("2026");

  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsStringLiteral(DETAIL_TABS)
      .withDefault("overview")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );

  const mockQuery = useQuery(saasQueries.mock());
  const products = mockQuery.data?.products ?? [];
  const index = products.findIndex((item) => item.id === id);
  const product: SaasProductItem | undefined = index >= 0 ? products[index] : undefined;
  const prevProduct = index > 0 ? products[index - 1] : undefined;
  const nextProduct = index >= 0 && index < products.length - 1 ? products[index + 1] : undefined;

  const handleTabChange = (value: string) => {
    if (isDetailTab(value)) void setActiveTab(value);
  };

  const handlePnlYearChange = (value: string) => {
    if (isPnlYear(value)) setPnlYear(value);
  };

  if (mockQuery.isLoading) {
    return (
      <Page title={t("detail.pageTitle")} titleIcon={Layers}>
        <DetailFormSkeleton />
      </Page>
    );
  }

  if (mockQuery.error) {
    return (
      <Page title={t("detail.pageTitle")} titleIcon={Layers}>
        <ErrorState error={mockQuery.error} onRetry={() => void mockQuery.refetch()} />
      </Page>
    );
  }

  if (!product) {
    return (
      <Page title={t("detail.pageTitle")} titleIcon={Layers}>
        <EmptyState
          title={t("detail.notFoundTitle")}
          description={t("detail.notFoundDescription")}
        />
      </Page>
    );
  }

  const pnlScale = pnlYear === "2025" ? 0.82 : 1;
  const pnlRevenue = Math.round(product.pnl.revenueBillion * pnlScale);
  const pnlDirectCost = Math.round(product.pnl.directCostBillion * pnlScale);
  const pnlOpex = Math.round(product.pnl.opexBillion * pnlScale);
  const pnlProfit = Math.round(product.pnl.profitBillion * pnlScale);

  const pnlSegments: SaasDonutLegendItem[] = [
    {
      label: t("detail.pnl.profit"),
      value: product.pnl.profitBillion,
      color: "var(--chart-1)",
      displayValue: `${formatDecimal(product.pnl.marginPercent)}%`,
    },
    {
      label: t("detail.pnl.directCost"),
      value: product.pnl.directCostBillion,
      color: "var(--chart-4)",
      displayValue: `${formatDecimal(product.pnl.directCostPercent)}%`,
    },
    {
      label: t("detail.pnl.opex"),
      value: product.pnl.opexBillion,
      color: "var(--chart-3)",
      displayValue: `${formatDecimal(product.pnl.opexPercent)}%`,
    },
  ];

  const packageSegments = toSegments(
    product.packageMix,
    (item) =>
      `${t("kpi.billionValue", { value: formatNumber(Math.round((product.arrBillion * item.value) / 100)) })} (${formatNumber(item.value)}%)`,
  );
  const industrySegments = toSegments(
    product.industryMix,
    (item) =>
      `${formatNumber(Math.round((product.customers * item.value) / 100))} (${formatNumber(item.value)}%)`,
  );

  const headerActions = canList ? (
    <div className="flex flex-wrap items-center gap-2">
      <FilterPillSelect
        compact
        icon={Layers}
        label={t("detail.productPicker")}
        value={product.id}
        onChange={(nextId) => {
          if (nextId && nextId !== product.id) router.push(PATHS.SAAS.DETAIL(nextId));
        }}
        options={products.map((item) => ({ value: item.id, label: item.name }))}
      />
      <div className="inline-flex items-center gap-2">
        <AppButton
          variant="outline"
          size="icon"
          aria-label={t("detail.prev")}
          disabled={!prevProduct}
          onClick={() => prevProduct && router.push(PATHS.SAAS.DETAIL(prevProduct.id))}
        >
          <ChevronLeft className="size-4" />
        </AppButton>
        <AppButton
          variant="outline"
          size="icon"
          aria-label={t("detail.next")}
          disabled={!nextProduct}
          onClick={() => nextProduct && router.push(PATHS.SAAS.DETAIL(nextProduct.id))}
        >
          <ChevronRight className="size-4" />
        </AppButton>
      </div>
    </div>
  ) : undefined;

  return (
    <Page title={t("detail.pageTitle")} titleIcon={Layers} actions={headerActions}>
      <div className="space-y-6">
        <div className="space-y-4">
          <section
            data-mock
            aria-label={t("detail.heroLabel")}
            className="border-warning/90 bg-warning-soft/25 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed px-5 py-4 shadow-2xs"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="text-success flex size-11 shrink-0 items-center justify-center">
                <SaasProductIcon productId={product.id} className="size-8" />
              </span>
              <div className="min-w-0 space-y-0.5">
                <h2 className="text-foreground text-lg font-bold tracking-tight">{product.name}</h2>
                <p className="text-muted-foreground text-xs">{product.description}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone={STATUS_TONE[product.status]}>
                {t(`status.${product.status}`)}
              </StatusBadge>
              <StatusBadge tone="info">
                {t("detail.versionBadge", { version: product.version })}
              </StatusBadge>
            </div>
          </section>

          <section
            aria-label={t("detail.kpiFinancialLabel")}
            className="grid grid-cols-2 gap-3 md:grid-cols-4 2xl:grid-cols-8"
          >
            <SaasKpiCard
              compact
              label={t("detail.kpi.revenue")}
              value={t("kpi.billionValue", { value: formatNumber(product.revenueBillion) })}
              icon={<Layers aria-hidden />}
              iconTone="success"
              delta={formatSignedPercent(product.revenueGrowthPercent)}
              deltaValue={product.revenueGrowthPercent}
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.mrr")}
              value={t("kpi.millionValue", { value: formatDecimal(product.mrrMillion) })}
              icon={<Wallet aria-hidden />}
              iconTone="success"
              delta={formatSignedPercent(product.mrrGrowthPercent)}
              deltaValue={product.mrrGrowthPercent}
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.arr")}
              value={t("kpi.billionValue", { value: formatNumber(product.arrBillion) })}
              icon={<Calendar aria-hidden />}
              iconTone="warning"
              delta={formatSignedPercent(product.arrGrowthPercent)}
              deltaValue={product.arrGrowthPercent}
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.margin")}
              value={`${formatDecimal(product.marginPercent)}%`}
              icon={<Percent aria-hidden />}
              iconTone="success"
              delta={t("detail.marginDelta", { value: formatDecimal(product.marginDeltaPoints) })}
              deltaValue={product.marginDeltaPoints}
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.customers")}
              value={formatNumber(product.customers)}
              icon={<Users aria-hidden />}
              iconTone="success"
              delta={formatSignedPercent(product.customerGrowthPercent)}
              deltaValue={product.customerGrowthPercent}
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.newCustomers")}
              value={`+${formatNumber(product.newCustomersYtd)}`}
              icon={<UserPlus aria-hidden />}
              iconTone="info"
              delta={formatSignedPercent(product.newCustomersGrowthPercent)}
              deltaValue={product.newCustomersGrowthPercent}
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.renewalDue")}
              value={formatNumber(product.renewalDue)}
              icon={<CalendarClock aria-hidden />}
              iconTone="warning"
            />
            <SaasKpiCard
              compact
              label={t("detail.kpi.churned")}
              value={formatNumber(product.churned)}
              icon={<UserX aria-hidden />}
              iconTone="danger"
              delta={formatSignedPercent(product.churnedDeltaPercent)}
              deltaValue={product.churnedDeltaPercent}
              invertDelta
            />
          </section>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="md:h-auto md:flex-wrap md:py-1 xl:h-9 xl:flex-nowrap xl:py-[3px]">
            {DETAIL_TABS.map((tab) => {
              const TabIcon = TAB_ICONS[tab];
              return (
                <TabsTrigger key={tab} value={tab} className="gap-1.5 px-2.5 2xl:px-3">
                  <TabIcon className="size-3.5 shrink-0" aria-hidden />
                  {t(`detail.tabs.${tab}`)}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="overview" className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
              <SectionCard
                title={t("detail.product360")}
                titleIcon={Layers}
                className="h-full"
                mock
              >
                <div className="@container">
                  <div className="flex flex-col gap-4 @min-[29rem]:flex-row @min-[29rem]:items-stretch">
                    <div className="bg-success-soft/45 border-success/40 flex shrink-0 flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center @min-[29rem]:w-32">
                      <SaasProductIcon productId={product.id} className="text-success size-9" />
                      <p className="text-foreground text-xs leading-snug font-bold">
                        {product.name}
                      </p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <KeyValueList
                        rows={[
                          { label: t("detail.fields.group"), value: product.group },
                          { label: t("detail.fields.pricingModel"), value: product.pricingModel },
                          {
                            label: t("detail.fields.currentVersion"),
                            value: `${product.version} (${product.versionDate})`,
                          },
                          {
                            label: t("detail.fields.status"),
                            value: (
                              <StatusBadge tone={STATUS_TONE[product.status]}>
                                {t(`status.${product.status}`)}
                              </StatusBadge>
                            ),
                          },
                          { label: t("detail.fields.roadmap"), value: product.roadmap },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={t("detail.customer360")}
                titleIcon={Users}
                className="flex h-full flex-col"
                mock
              >
                <div className="@container flex flex-1 flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <Building2 className="text-success mt-0.5 size-6 shrink-0" aria-hidden />
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-foreground text-sm font-bold">
                          {product.customer360.company}
                        </p>
                        <p className="text-muted-foreground text-xs">{product.customer360.group}</p>
                      </div>
                    </div>
                    <Star
                      className="text-warning fill-warning mt-0.5 size-4 shrink-0"
                      aria-hidden
                    />
                  </div>

                  <dl className="border-border/70 grid grid-cols-2 gap-3 border-y py-3 @min-[30rem]:grid-cols-4">
                    <div className="space-y-0.5">
                      <dt className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                        <CircleDollarSign className="text-success size-3.5 shrink-0" aria-hidden />
                        {t("detail.customer360Fields.revenue")}
                      </dt>
                      <dd className="text-foreground text-sm font-bold tabular-nums">
                        {t("kpi.billionValue", {
                          value: formatNumber(product.customer360.revenueBillion),
                        })}
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                        <Layers className="text-primary size-3.5 shrink-0" aria-hidden />
                        {t("detail.customer360Fields.projects")}
                      </dt>
                      <dd className="text-foreground text-sm font-bold tabular-nums">
                        {formatNumber(product.customer360.projects)}
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                        <Package className="text-chart-4 size-3.5 shrink-0" aria-hidden />
                        {t("detail.customer360Fields.products")}
                      </dt>
                      <dd className="text-foreground text-sm font-bold">
                        {product.customer360.products}
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                        <Calendar className="text-warning size-3.5 shrink-0" aria-hidden />
                        {t("detail.customer360Fields.since")}
                      </dt>
                      <dd className="text-foreground text-sm font-bold">
                        {product.customer360.since}
                      </dd>
                    </div>
                  </dl>

                  <AppButton
                    variant="outline"
                    className="w-full"
                    leftIcon={<Users className="size-4" aria-hidden />}
                    onClick={() => void setActiveTab("customer")}
                  >
                    {t("detail.viewCustomer360")}
                  </AppButton>
                </div>
              </SectionCard>

              <SectionCard
                title={t("detail.pnlTitle")}
                titleIcon={CircleDollarSign}
                className="h-full lg:col-span-2 xl:col-span-1"
                headerRight={
                  <FilterPillSelect
                    compact
                    label=""
                    value={pnlYear}
                    onChange={handlePnlYearChange}
                    options={PNL_YEARS.map((y) => ({
                      value: y,
                      label: t("periodYear", { year: y }),
                    }))}
                  />
                }
                mock
              >
                <div className="@container space-y-4">
                  <KeyValueList
                    rows={[
                      {
                        label: t("detail.pnl.revenue"),
                        value: t("kpi.billionValue", { value: formatNumber(pnlRevenue) }),
                      },
                      {
                        label: t("detail.pnl.directCost"),
                        value: t("kpi.billionValue", { value: formatNumber(pnlDirectCost) }),
                      },
                      {
                        label: t("detail.pnl.opex"),
                        value: t("kpi.billionValue", { value: formatNumber(pnlOpex) }),
                      },
                      {
                        label: t("detail.pnl.profit"),
                        value: t("kpi.billionValue", { value: formatNumber(pnlProfit) }),
                        highlight: true,
                      },
                      {
                        label: t("detail.pnl.margin"),
                        value: `${formatDecimal(product.pnl.marginPercent)}%`,
                      },
                    ]}
                  />
                  <div className="border-border/70 flex flex-col items-center gap-4 border-t pt-4 @min-[24rem]:flex-row">
                    <DonutChart
                      segments={pnlSegments}
                      size={160}
                      thickness={32}
                      showPercent
                      ariaLabel={t("detail.pnlTitle")}
                      center={
                        <>
                          <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                            {t("kpi.billionValue", { value: formatNumber(pnlRevenue) })}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {t("detail.pnl.revenue")}
                          </span>
                        </>
                      }
                    />
                    <div className="w-full min-w-0 flex-1">
                      <SaasDonutLegend segments={pnlSegments} />
                    </div>
                  </div>
                </div>
              </SectionCard>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
              <SectionCard
                title={t("detail.revenueTitle")}
                titleIcon={TrendingUp}
                className="flex h-full flex-col lg:col-span-2 xl:col-span-1"
                mock
              >
                <div className="flex flex-1 flex-col justify-between gap-4">
                  <ComboChart
                    xAxis="month"
                    yAxis="billionVnd"
                    rightAxis="marginPercent"
                    labels={MONTH_LABELS}
                    height={360}
                    bars={[
                      {
                        label: t("detail.revenueSeries"),
                        color: "var(--chart-1)",
                        values: product.monthlyRevenueBillion,
                      },
                    ]}
                    lines={[
                      {
                        label: t("detail.pnl.margin"),
                        color: "var(--chart-4)",
                        values: product.monthlyMarginPercent,
                      },
                    ]}
                    formatTick={(value) => formatNumber(Math.round(value))}
                    formatRightTick={(value) => `${Math.round(value)}%`}
                    ariaLabel={t("detail.revenueTitle")}
                  />
                  <div className="flex flex-nowrap items-center justify-center gap-x-4 overflow-x-auto text-xs whitespace-nowrap">
                    <span className="text-muted-foreground inline-flex items-center gap-1.5 font-medium">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: "var(--chart-1)" }}
                      />
                      {t("detail.revenueSeries")}
                    </span>
                    <span className="text-muted-foreground inline-flex items-center gap-1.5 font-medium">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--chart-4)" }}
                      />
                      {t("detail.pnl.margin")}
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={t("detail.packageTitle")}
                titleIcon={PieChart}
                className="h-full"
                mock
              >
                <div className="flex flex-col items-center gap-4">
                  <DonutChart
                    segments={packageSegments}
                    size={160}
                    thickness={32}
                    showPercent
                    ariaLabel={t("detail.packageTitle")}
                    center={
                      <>
                        <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                          {t("kpi.billionValue", { value: formatNumber(product.arrBillion) })}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("detail.revenueLabel")}
                        </span>
                      </>
                    }
                  />
                  <SaasDonutLegend segments={packageSegments} />
                </div>
              </SectionCard>

              <SectionCard
                title={t("detail.industryTitle")}
                titleIcon={Building2}
                className="h-full"
                mock
              >
                <div className="flex flex-col items-center gap-4">
                  <DonutChart
                    segments={industrySegments}
                    size={160}
                    thickness={32}
                    showPercent
                    ariaLabel={t("detail.industryTitle")}
                    center={
                      <>
                        <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                          {formatNumber(product.customers)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("chart.customerLabel")}
                        </span>
                      </>
                    }
                  />
                  <SaasDonutLegend segments={industrySegments} />
                </div>
              </SectionCard>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard
                title={t("detail.contractsTitle")}
                titleIcon={FileText}
                className="h-full"
                mock
              >
                <KeyValueList
                  rows={[
                    {
                      label: t("detail.contracts.total"),
                      value: formatNumber(product.contracts.total),
                      icon: FileText,
                      iconClassName: "text-success",
                    },
                    {
                      label: t("detail.contracts.active"),
                      value: formatNumber(product.contracts.active),
                      icon: CheckCircle2,
                      iconClassName: "text-success",
                    },
                    {
                      label: t("detail.contracts.activeValue"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.activeValueBillion),
                      }),
                      icon: Layers,
                      iconClassName: "text-warning",
                    },
                    {
                      label: t("detail.contracts.revenue2026"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.revenueYtdBillion),
                      }),
                      icon: BarChart3,
                      iconClassName: "text-primary",
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard
                title={t("detail.docsTitle")}
                titleIcon={FolderOpen}
                className="h-full"
                mock
              >
                <ul className="divide-border/70 divide-y text-sm">
                  {product.documents.map((doc) => (
                    <li
                      key={doc.label}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="text-foreground inline-flex min-w-0 items-center gap-2 font-medium">
                        <FileText className="text-success size-4 shrink-0" aria-hidden />
                        <TruncatedText
                          text={`${doc.label} (${formatNumber(doc.count)})`}
                          lines={1}
                        />
                      </span>
                      <AppButton
                        variant="ghost"
                        size="icon"
                        aria-label={doc.label}
                        onClick={() => void setActiveTab("documents")}
                      >
                        <ExternalLink className="size-4" />
                      </AppButton>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>
          </TabsContent>

          <TabsContent value="product" className="mt-6">
            <SectionCard title={t("detail.product360")} titleIcon={Layers} mock>
              <KeyValueList
                rows={[
                  { label: t("detail.fields.group"), value: product.group },
                  { label: t("detail.fields.pricingModel"), value: product.pricingModel },
                  {
                    label: t("detail.fields.currentVersion"),
                    value: `${product.version} (${product.versionDate})`,
                  },
                  {
                    label: t("detail.fields.status"),
                    value: (
                      <StatusBadge tone={STATUS_TONE[product.status]}>
                        {t(`status.${product.status}`)}
                      </StatusBadge>
                    ),
                  },
                  { label: t("detail.fields.roadmap"), value: product.roadmap },
                ]}
              />
            </SectionCard>
          </TabsContent>

          <TabsContent value="customer" className="mt-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard title={t("detail.customer360")} titleIcon={Users} mock>
                <KeyValueList
                  rows={[
                    {
                      label: t("detail.customer360Fields.company"),
                      value: product.customer360.company,
                    },
                    {
                      label: t("detail.customer360Fields.revenue"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.customer360.revenueBillion),
                      }),
                    },
                    {
                      label: t("detail.customer360Fields.projects"),
                      value: formatNumber(product.customer360.projects),
                    },
                    {
                      label: t("detail.customer360Fields.products"),
                      value: product.customer360.products,
                    },
                    {
                      label: t("detail.customer360Fields.since"),
                      value: product.customer360.since,
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard title={t("detail.industryTitle")} titleIcon={Building2} mock>
                <div className="flex flex-col items-center gap-4">
                  <DonutChart
                    segments={industrySegments}
                    size={160}
                    thickness={32}
                    showPercent
                    ariaLabel={t("detail.industryTitle")}
                    center={
                      <>
                        <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                          {formatNumber(product.customers)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("chart.customerLabel")}
                        </span>
                      </>
                    }
                  />
                  <SaasDonutLegend segments={industrySegments} />
                </div>
              </SectionCard>
            </div>
          </TabsContent>

          <TabsContent value="pnl" className="mt-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard title={t("detail.pnlTitle")} titleIcon={CircleDollarSign} mock>
                <KeyValueList
                  rows={[
                    {
                      label: t("detail.pnl.revenue"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(pnlRevenue),
                      }),
                    },
                    {
                      label: t("detail.pnl.directCost"),
                      value: `${t("kpi.billionValue", { value: formatNumber(pnlDirectCost) })} (${formatDecimal(product.pnl.directCostPercent)}%)`,
                    },
                    {
                      label: t("detail.pnl.opex"),
                      value: `${t("kpi.billionValue", { value: formatNumber(pnlOpex) })} (${formatDecimal(product.pnl.opexPercent)}%)`,
                    },
                    {
                      label: t("detail.pnl.profit"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(pnlProfit),
                      }),
                      highlight: true,
                    },
                    {
                      label: t("detail.pnl.margin"),
                      value: `${formatDecimal(product.pnl.marginPercent)}%`,
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard title={t("detail.revenueTitle")} titleIcon={TrendingUp} mock>
                <ComboChart
                  xAxis="month"
                  yAxis="billionVnd"
                  rightAxis="marginPercent"
                  labels={MONTH_LABELS}
                  bars={[
                    {
                      label: t("detail.revenueSeries"),
                      color: "var(--chart-1)",
                      values: product.monthlyRevenueBillion,
                    },
                  ]}
                  lines={[
                    {
                      label: t("detail.pnl.margin"),
                      color: "var(--chart-4)",
                      values: product.monthlyMarginPercent,
                    },
                  ]}
                  formatTick={(value) => formatNumber(Math.round(value))}
                  formatRightTick={(value) => `${Math.round(value)}%`}
                  ariaLabel={t("detail.revenueTitle")}
                />
              </SectionCard>
            </div>
          </TabsContent>

          <TabsContent value="contracts" className="mt-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard title={t("detail.contractsTitle")} titleIcon={FileText} mock>
                <KeyValueList
                  rows={[
                    {
                      label: t("detail.contracts.total"),
                      value: formatNumber(product.contracts.total),
                      icon: FileText,
                      iconClassName: "text-success",
                    },
                    {
                      label: t("detail.contracts.active"),
                      value: formatNumber(product.contracts.active),
                      icon: CheckCircle2,
                      iconClassName: "text-success",
                    },
                    {
                      label: t("detail.contracts.activeValue"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.activeValueBillion),
                      }),
                      icon: Layers,
                      iconClassName: "text-warning",
                    },
                    {
                      label: t("detail.contracts.revenue2026"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.revenueYtdBillion),
                      }),
                      icon: BarChart3,
                      iconClassName: "text-primary",
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard title={t("detail.packageTitle")} titleIcon={PieChart} mock>
                <div className="flex flex-col items-center gap-4">
                  <DonutChart
                    segments={packageSegments}
                    size={160}
                    thickness={32}
                    showPercent
                    ariaLabel={t("detail.packageTitle")}
                    center={
                      <>
                        <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                          {t("kpi.billionValue", { value: formatNumber(product.arrBillion) })}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("detail.revenueLabel")}
                        </span>
                      </>
                    }
                  />
                  <SaasDonutLegend segments={packageSegments} />
                </div>
              </SectionCard>
            </div>
          </TabsContent>

          <TabsContent value="usage" className="mt-6">
            <section
              aria-label={t("detail.tabs.usage")}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              <SaasKpiCard
                label={t("detail.usage.activeUsers")}
                value={formatNumber(product.usage.activeUsers)}
                icon={<Activity aria-hidden />}
                iconTone="primary"
              />
              <SaasKpiCard
                label={t("detail.usage.uptime")}
                value={`${formatDecimal(product.usage.uptimePercent)}%`}
                icon={<ShieldCheck aria-hidden />}
                iconTone="success"
              />
              <SaasKpiCard
                label={t("detail.usage.latency")}
                value={`${formatNumber(product.usage.avgLatencyMs)} ms`}
                icon={<Gauge aria-hidden />}
                iconTone="info"
              />
              <SaasKpiCard
                label={t("detail.usage.nps")}
                value={formatNumber(product.usage.npsScore)}
                icon={<HeartHandshake aria-hidden />}
                iconTone="success"
              />
            </section>
          </TabsContent>

          <TabsContent value="roadmap" className="mt-6">
            <SectionCard title={t("detail.tabs.roadmap")} titleIcon={GitBranch} mock>
              <ul className="divide-border/70 divide-y">
                {product.roadmapItems.map((item) => (
                  <li
                    key={item.version}
                    className="flex flex-wrap items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="space-y-0.5">
                      <p className="text-foreground font-mono text-sm font-bold">
                        {item.version} · {item.targetDate}
                      </p>
                      <p className="text-muted-foreground text-xs">{item.summary}</p>
                    </div>
                    <StatusBadge tone={ROADMAP_TONE[item.status]}>
                      {t(`detail.roadmapStatus.${item.status}`)}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </TabsContent>

          <TabsContent value="documents" className="mt-6">
            <SectionCard title={t("detail.docsTitle")} titleIcon={FolderOpen} mock>
              <ul className="divide-border/70 divide-y text-sm">
                {product.documents.map((doc) => (
                  <li
                    key={doc.label}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <span className="text-foreground inline-flex min-w-0 items-center gap-2 font-medium">
                      <FileText className="text-success size-4 shrink-0" aria-hidden />
                      <span>
                        {doc.label} ({formatNumber(doc.count)})
                      </span>
                    </span>
                    <AppButton
                      variant="outline"
                      onClick={() => toast.info(t("detail.openDocToast", { name: doc.label }))}
                    >
                      {t("detail.openDoc")}
                    </AppButton>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </TabsContent>
        </Tabs>
      </div>
    </Page>
  );
};
