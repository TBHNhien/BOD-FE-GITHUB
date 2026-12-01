"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  FileText,
  FolderOpen,
  Gauge,
  GitBranch,
  HeartHandshake,
  Layers,
  Percent,
  PieChart,
  ShieldCheck,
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
} from "@/shared/components";
import type { DonutSegment, StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { SaasDonutLegend } from "../components/SaasDonutLegend";
import type { SaasDonutLegendItem } from "../components/SaasDonutLegend";
import { SaasProductIcon } from "../components/SaasProductIcon";
import { SaasKpiCard } from "../components/SaasKpiCard";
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

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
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
  value: string;
}

const KeyValueList = ({ rows }: { rows: readonly KeyValueRow[] }) => (
  <dl className="divide-border/70 divide-y text-sm">
    {rows.map((row) => (
      <div
        key={row.label}
        className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
      >
        <dt className="text-muted-foreground shrink-0">{row.label}</dt>
        <dd className="text-foreground text-right font-semibold tabular-nums">{row.value}</dd>
      </div>
    ))}
  </dl>
);

export const SaasDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const t = useTranslations("saas");
  const tNav = useTranslations("nav");
  const { can } = usePermissions();
  const canList = can("Product.ReadAll");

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

  const breadcrumb = [
    ...(canList ? [{ label: tNav("saas"), href: PATHS.SAAS.ROOT }] : []),
    { label: product?.name ?? id },
  ];

  if (mockQuery.isLoading) {
    return (
      <Page title={t("detail.pageTitle")} titleIcon={Layers} breadcrumb={breadcrumb}>
        <DetailFormSkeleton />
      </Page>
    );
  }

  if (mockQuery.error) {
    return (
      <Page title={t("detail.pageTitle")} titleIcon={Layers} breadcrumb={breadcrumb}>
        <ErrorState error={mockQuery.error} onRetry={() => void mockQuery.refetch()} />
      </Page>
    );
  }

  if (!product) {
    return (
      <Page title={t("detail.pageTitle")} titleIcon={Layers} breadcrumb={breadcrumb}>
        <EmptyState
          title={t("detail.notFoundTitle")}
          description={t("detail.notFoundDescription")}
        />
      </Page>
    );
  }

  const pnlSegments: DonutSegment[] = [
    { label: t("detail.pnl.profit"), value: product.pnl.profitBillion, color: "var(--chart-1)" },
    {
      label: t("detail.pnl.directCost"),
      value: product.pnl.directCostBillion,
      color: "var(--chart-4)",
    },
    { label: t("detail.pnl.opex"), value: product.pnl.opexBillion, color: "var(--chart-2)" },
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
  ) : undefined;

  return (
    <Page
      title={t("detail.pageTitle")}
      subtitle={product.name}
      titleIcon={Layers}
      breadcrumb={breadcrumb}
      actions={headerActions}
    >
      <div className="space-y-7">
        <div className="space-y-4">
          <section
            data-mock
            aria-label={t("detail.heroLabel")}
            className="border-warning/60 bg-warning-soft/25 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed p-5 shadow-2xs"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="bg-success-soft text-success flex size-11 shrink-0 items-center justify-center rounded-full">
                <SaasProductIcon productId={product.id} className="size-5" />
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
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <SaasKpiCard
              label={t("detail.kpi.revenue")}
              value={t("kpi.billionValue", { value: formatNumber(product.revenueBillion) })}
              icon={<CircleDollarSign className="size-4" aria-hidden />}
              iconTone="success"
              delta={formatSignedPercent(product.revenueGrowthPercent)}
              deltaValue={product.revenueGrowthPercent}
            />
            <SaasKpiCard
              label={t("detail.kpi.mrr")}
              value={t("kpi.millionValue", { value: formatDecimal(product.mrrMillion) })}
              icon={<Wallet className="size-4" aria-hidden />}
              iconTone="primary"
              delta={formatSignedPercent(product.mrrGrowthPercent)}
              deltaValue={product.mrrGrowthPercent}
            />
            <SaasKpiCard
              label={t("detail.kpi.arr")}
              value={t("kpi.billionValue", { value: formatNumber(product.arrBillion) })}
              icon={<BarChart3 className="size-4" aria-hidden />}
              iconTone="warning"
              delta={formatSignedPercent(product.arrGrowthPercent)}
              deltaValue={product.arrGrowthPercent}
            />
            <SaasKpiCard
              label={t("detail.kpi.margin")}
              value={`${formatDecimal(product.marginPercent)}%`}
              icon={<Percent className="size-4" aria-hidden />}
              iconTone="success"
              delta={t("detail.marginDelta", { value: formatDecimal(product.marginDeltaPoints) })}
              deltaValue={product.marginDeltaPoints}
            />
          </section>

          <section
            aria-label={t("detail.kpiCustomerLabel")}
            className="grid grid-cols-2 gap-4 xl:grid-cols-4"
          >
            <SaasKpiCard
              large={false}
              label={t("detail.kpi.customers")}
              value={formatNumber(product.customers)}
              icon={<Users className="size-4" aria-hidden />}
              iconTone="success"
              delta={formatSignedPercent(product.customerGrowthPercent)}
              deltaValue={product.customerGrowthPercent}
            />
            <SaasKpiCard
              large={false}
              label={t("detail.kpi.newCustomers")}
              value={`+${formatNumber(product.newCustomersYtd)}`}
              icon={<UserPlus className="size-4" aria-hidden />}
              iconTone="info"
              delta={formatSignedPercent(product.newCustomersGrowthPercent)}
              deltaValue={product.newCustomersGrowthPercent}
            />
            <SaasKpiCard
              large={false}
              label={t("detail.kpi.renewalDue")}
              value={formatNumber(product.renewalDue)}
              icon={<CalendarClock className="size-4" aria-hidden />}
              iconTone="warning"
            />
            <SaasKpiCard
              large={false}
              label={t("detail.kpi.churned")}
              value={formatNumber(product.churned)}
              icon={<UserX className="size-4" aria-hidden />}
              iconTone="danger"
              delta={formatSignedPercent(product.churnedDeltaPercent)}
              deltaValue={product.churnedDeltaPercent}
              invertDelta
            />
          </section>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList>
            {DETAIL_TABS.map((tab) => {
              const TabIcon = TAB_ICONS[tab];
              return (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark:data-active:text-primary-foreground gap-1.5 px-3"
                >
                  <TabIcon className="size-3.5 shrink-0" aria-hidden />
                  {t(`detail.tabs.${tab}`)}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="overview" className="mt-6 space-y-7">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <SectionCard title={t("detail.product360")} titleIcon={Layers} mock>
                <KeyValueList
                  rows={[
                    { label: t("detail.fields.group"), value: product.group },
                    { label: t("detail.fields.pricingModel"), value: product.pricingModel },
                    {
                      label: t("detail.fields.currentVersion"),
                      value: `${product.version} (${product.versionDate})`,
                    },
                    { label: t("detail.fields.status"), value: t(`status.${product.status}`) },
                    { label: t("detail.fields.roadmap"), value: product.roadmap },
                  ]}
                />
              </SectionCard>

              <SectionCard title={t("detail.customer360")} titleIcon={Users} mock>
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <p className="text-foreground text-sm font-bold">
                      {product.customer360.company}
                    </p>
                    <p className="text-muted-foreground text-xs">{product.customer360.group}</p>
                  </div>
                  <dl className="border-border/70 grid grid-cols-2 gap-3 border-y py-3 text-center sm:grid-cols-4">
                    <div className="space-y-0.5">
                      <dd className="text-foreground text-sm font-bold tabular-nums">
                        {t("kpi.billionValue", {
                          value: formatNumber(product.customer360.revenueBillion),
                        })}
                      </dd>
                      <dt className="text-muted-foreground text-xs">
                        {t("detail.customer360Fields.revenue")}
                      </dt>
                    </div>
                    <div className="space-y-0.5">
                      <dd className="text-foreground text-sm font-bold tabular-nums">
                        {formatNumber(product.customer360.projects)}
                      </dd>
                      <dt className="text-muted-foreground text-xs">
                        {t("detail.customer360Fields.projects")}
                      </dt>
                    </div>
                    <div className="space-y-0.5">
                      <dd className="text-foreground text-sm font-bold">
                        {product.customer360.products}
                      </dd>
                      <dt className="text-muted-foreground text-xs">
                        {t("detail.customer360Fields.products")}
                      </dt>
                    </div>
                    <div className="space-y-0.5">
                      <dd className="text-foreground text-sm font-bold">
                        {product.customer360.since}
                      </dd>
                      <dt className="text-muted-foreground text-xs">
                        {t("detail.customer360Fields.since")}
                      </dt>
                    </div>
                  </dl>
                  <AppButton
                    variant="outline"
                    className="w-full"
                    onClick={() => void setActiveTab("customer")}
                  >
                    {t("detail.viewCustomer360")}
                  </AppButton>
                </div>
              </SectionCard>

              <SectionCard title={t("detail.pnlTitle")} titleIcon={CircleDollarSign} mock>
                <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
                  <div className="w-full flex-1">
                    <KeyValueList
                      rows={[
                        {
                          label: t("detail.pnl.revenue"),
                          value: t("kpi.billionValue", {
                            value: formatNumber(product.pnl.revenueBillion),
                          }),
                        },
                        {
                          label: t("detail.pnl.directCost"),
                          value: t("kpi.billionValue", {
                            value: formatNumber(product.pnl.directCostBillion),
                          }),
                        },
                        {
                          label: t("detail.pnl.opex"),
                          value: t("kpi.billionValue", {
                            value: formatNumber(product.pnl.opexBillion),
                          }),
                        },
                        {
                          label: t("detail.pnl.profit"),
                          value: t("kpi.billionValue", {
                            value: formatNumber(product.pnl.profitBillion),
                          }),
                        },
                        {
                          label: t("detail.pnl.margin"),
                          value: `${formatDecimal(product.pnl.marginPercent)}%`,
                        },
                      ]}
                    />
                  </div>
                  <DonutChart
                    segments={pnlSegments}
                    size={160}
                    thickness={32}
                    showPercent
                    ariaLabel={t("detail.pnlTitle")}
                    center={
                      <>
                        <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                          {t("kpi.billionValue", {
                            value: formatNumber(product.pnl.revenueBillion),
                          })}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("detail.pnl.revenue")}
                        </span>
                      </>
                    }
                  />
                </div>
              </SectionCard>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <SectionCard
                title={t("detail.revenueTitle")}
                subtitle={t("detail.revenueSubtitle", {
                  margin: formatDecimal(product.marginPercent),
                })}
                titleIcon={TrendingUp}
                className="flex flex-col"
                mock
              >
                <div className="flex flex-1 flex-col justify-between gap-4">
                  <ComboChart
                    labels={MONTH_LABELS}
                    height={460}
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
                        color: "var(--chart-3)",
                        values: product.monthlyMarginPercent,
                      },
                    ]}
                    formatTick={(value) => formatNumber(Math.round(value))}
                    ariaLabel={t("detail.revenueTitle")}
                  />
                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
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
                        style={{ backgroundColor: "var(--chart-3)" }}
                      />
                      {t("detail.pnl.margin")}
                    </span>
                  </div>
                </div>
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

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <SectionCard title={t("detail.customerHealthTitle")} titleIcon={Users} mock>
                <dl className="grid grid-cols-2 gap-3">
                  <div className="bg-success-soft/45 flex items-start gap-3 rounded-xl p-3.5">
                    <span className="bg-card text-success flex size-9 shrink-0 items-center justify-center rounded-full shadow-2xs">
                      <Users className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground text-xs font-medium">
                        {t("detail.kpi.customers")}
                      </dt>
                      <dd className="text-foreground text-xl leading-tight font-bold tabular-nums">
                        {formatNumber(product.customers)}
                      </dd>
                      <p className="text-success text-xs font-semibold tabular-nums">
                        {formatSignedPercent(product.customerGrowthPercent)}
                      </p>
                    </div>
                  </div>

                  <div className="bg-chart-4/10 flex items-start gap-3 rounded-xl p-3.5">
                    <span className="bg-card text-chart-4 flex size-9 shrink-0 items-center justify-center rounded-full shadow-2xs">
                      <UserPlus className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground text-xs font-medium">
                        {t("detail.kpi.newCustomers")}
                      </dt>
                      <dd className="text-chart-4 text-xl leading-tight font-bold tabular-nums">
                        +{formatNumber(product.newCustomersYtd)}
                      </dd>
                      <p className="text-success text-xs font-semibold tabular-nums">
                        {formatSignedPercent(product.newCustomersGrowthPercent)}
                      </p>
                    </div>
                  </div>

                  <div className="bg-warning-soft/50 flex items-start gap-3 rounded-xl p-3.5">
                    <span className="bg-card text-warning flex size-9 shrink-0 items-center justify-center rounded-full shadow-2xs">
                      <CalendarClock className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground text-xs font-medium">
                        {t("detail.kpi.renewalDue")}
                      </dt>
                      <dd className="text-warning text-xl leading-tight font-bold tabular-nums">
                        {formatNumber(product.renewalDue)}
                      </dd>
                    </div>
                  </div>

                  <div className="bg-destructive/10 flex items-start gap-3 rounded-xl p-3.5">
                    <span className="bg-card text-destructive flex size-9 shrink-0 items-center justify-center rounded-full shadow-2xs">
                      <UserX className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground text-xs font-medium">
                        {t("detail.kpi.churned")}
                      </dt>
                      <dd className="text-destructive text-xl leading-tight font-bold tabular-nums">
                        {formatNumber(product.churned)}
                      </dd>
                      <p className="text-success text-xs font-semibold tabular-nums">
                        {formatSignedPercent(product.churnedDeltaPercent)}
                      </p>
                    </div>
                  </div>
                </dl>
              </SectionCard>

              <SectionCard title={t("detail.contractsTitle")} titleIcon={FileText} mock>
                <KeyValueList
                  rows={[
                    {
                      label: t("detail.contracts.total"),
                      value: formatNumber(product.contracts.total),
                    },
                    {
                      label: t("detail.contracts.active"),
                      value: formatNumber(product.contracts.active),
                    },
                    {
                      label: t("detail.contracts.activeValue"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.activeValueBillion),
                      }),
                    },
                    {
                      label: t("detail.contracts.revenue2026"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.revenueYtdBillion),
                      }),
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard title={t("detail.docsTitle")} titleIcon={FolderOpen} mock>
                <ul className="divide-border/70 divide-y text-sm">
                  {product.documents.map((doc) => (
                    <li
                      key={doc.label}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="text-foreground font-medium">
                        {doc.label} ({formatNumber(doc.count)})
                      </span>
                      <AppButton
                        variant="ghost"
                        size="icon"
                        aria-label={doc.label}
                        onClick={() => void setActiveTab("documents")}
                      >
                        <ArrowUpRight className="size-4" />
                      </AppButton>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>
          </TabsContent>

          <TabsContent value="product" className="mt-6">
            <SectionCard title={t("detail.product360")} mock>
              <KeyValueList
                rows={[
                  { label: t("detail.fields.group"), value: product.group },
                  { label: t("detail.fields.pricingModel"), value: product.pricingModel },
                  {
                    label: t("detail.fields.currentVersion"),
                    value: `${product.version} (${product.versionDate})`,
                  },
                  { label: t("detail.fields.status"), value: t(`status.${product.status}`) },
                  { label: t("detail.fields.roadmap"), value: product.roadmap },
                ]}
              />
            </SectionCard>
          </TabsContent>

          <TabsContent value="customer" className="mt-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard
                title={t("detail.customer360")}
                subtitle={product.customer360.group}
                mock
              >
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
                        value: formatNumber(product.pnl.revenueBillion),
                      }),
                    },
                    {
                      label: t("detail.pnl.directCost"),
                      value: `${t("kpi.billionValue", { value: formatNumber(product.pnl.directCostBillion) })} (${formatDecimal(product.pnl.directCostPercent)}%)`,
                    },
                    {
                      label: t("detail.pnl.opex"),
                      value: `${t("kpi.billionValue", { value: formatNumber(product.pnl.opexBillion) })} (${formatDecimal(product.pnl.opexPercent)}%)`,
                    },
                    {
                      label: t("detail.pnl.profit"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.pnl.profitBillion),
                      }),
                    },
                    {
                      label: t("detail.pnl.margin"),
                      value: `${formatDecimal(product.pnl.marginPercent)}%`,
                    },
                  ]}
                />
              </SectionCard>

              <SectionCard
                title={t("detail.revenueTitle")}
                subtitle={t("detail.revenueSubtitle", {
                  margin: formatDecimal(product.marginPercent),
                })}
                mock
              >
                <ComboChart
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
                      color: "var(--chart-3)",
                      values: product.monthlyMarginPercent,
                    },
                  ]}
                  formatTick={(value) => formatNumber(Math.round(value))}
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
                    },
                    {
                      label: t("detail.contracts.active"),
                      value: formatNumber(product.contracts.active),
                    },
                    {
                      label: t("detail.contracts.activeValue"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.activeValueBillion),
                      }),
                    },
                    {
                      label: t("detail.contracts.revenue2026"),
                      value: t("kpi.billionValue", {
                        value: formatNumber(product.contracts.revenueYtdBillion),
                      }),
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
                icon={<Activity className="size-4" aria-hidden />}
                iconTone="primary"
              />
              <SaasKpiCard
                label={t("detail.usage.uptime")}
                value={`${formatDecimal(product.usage.uptimePercent)}%`}
                icon={<ShieldCheck className="size-4" aria-hidden />}
                iconTone="success"
              />
              <SaasKpiCard
                label={t("detail.usage.latency")}
                value={`${formatNumber(product.usage.avgLatencyMs)} ms`}
                icon={<Gauge className="size-4" aria-hidden />}
                iconTone="info"
              />
              <SaasKpiCard
                label={t("detail.usage.nps")}
                value={formatNumber(product.usage.npsScore)}
                icon={<HeartHandshake className="size-4" aria-hidden />}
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
            <SectionCard title={t("detail.docsTitle")} mock>
              <ul className="divide-border/70 divide-y text-sm">
                {product.documents.map((doc) => (
                  <li
                    key={doc.label}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <span className="text-foreground font-medium">
                      {doc.label} ({formatNumber(doc.count)})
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
