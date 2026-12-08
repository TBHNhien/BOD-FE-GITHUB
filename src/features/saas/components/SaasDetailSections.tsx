"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  Building2,
  CalendarClock,
  ChartColumnIncreasing,
  Coins,
  Eye,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Layers,
  PieChart,
  ShieldCheck,
  UserPlus,
  Users,
  UserX,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  ComboChart,
  DetailSheet,
  DonutChart,
  SectionCard,
  StatusBadge,
  TruncatedText,
  type StatusTone,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { SaasCustomerGroup, SaasProductStatus } from "../saas.mock";
import type {
  SaasCustomerCardDto,
  SaasMixItemDto,
  SaasProductOverviewResponse,
} from "../types/saas.type";
import { SaasDonutLegend, type SaasDonutLegendItem } from "./SaasDonutLegend";
import { mapSaasProductStatus } from "./SaasProductCard";
import { SaasProductIcon } from "./SaasProductIcon";

const BILLION = 1_000_000_000;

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

const GROUP_TONE: Record<SaasCustomerGroup, StatusTone> = {
  active: "success",
  new: "info",
  renewal: "warning",
  churned: "danger",
};

const ROADMAP_TONE: Record<"released" | "inProgress" | "planned", StatusTone> = {
  released: "success",
  inProgress: "warning",
  planned: "info",
};

const normalizeCustomerGroup = (raw: string): SaasCustomerGroup => {
  const upper = raw.toUpperCase();
  if (upper === "NEW") return "new";
  if (upper === "RENEWAL") return "renewal";
  if (upper === "CHURNED") return "churned";
  return "active";
};

const normalizeRoadmapStatus = (raw: string): "released" | "inProgress" | "planned" => {
  const upper = raw.toUpperCase();
  if (upper === "RELEASED" || upper === "DONE") return "released";
  if (upper === "IN_PROGRESS" || upper === "INPROGRESS") return "inProgress";
  return "planned";
};

const toSegments = (items: readonly SaasMixItemDto[]): SaasDonutLegendItem[] =>
  items
    .filter((item) => item.value > 0)
    .map((item, index) => ({
      label: item.label,
      value: item.value,
      color: CHART_COLORS[index % CHART_COLORS.length],
      displayValue: `${formatDecimal(item.value)}%`,
    }));

const toBillionOrNull = (value: number | null | undefined): number | null =>
  value === null || value === undefined || !Number.isFinite(value)
    ? null
    : Math.round((value / BILLION) * 1000) / 1000;

const sumNullableValues = (values: readonly (number | null | undefined)[]): number | null => {
  let hasValue = false;
  let total = 0;
  for (const v of values) {
    if (v !== null && v !== undefined && Number.isFinite(v)) {
      hasValue = true;
      total += v;
    }
  }
  return hasValue ? total : null;
};

/**
 * Section 1 — Product 360°:
 * Thông tin sản phẩm + Cơ cấu gói cước + Phân loại theo ngành + Roadmap (`GET /api/v1/saas/products/{id}/overview`).
 */
export const SaasProduct360Section = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const { product, kpi, usage, packageMix, industryMix, roadmapItems } = overview;

  const statusKey = mapSaasProductStatus(product.status);
  const packageSegments = toSegments(packageMix);
  const industrySegments = toSegments(industryMix);

  const versionText = product.version
    ? product.versionDate
      ? `${product.version} (${formatDisplayDate(product.versionDate)})`
      : product.version
    : "—";

  const infoRows = [
    { label: t("detail.fields.code"), value: product.code || "—" },
    { label: t("detail.fields.group"), value: product.group || "—" },
    { label: t("detail.fields.pricingModel"), value: product.pricingModel || "—" },
    { label: t("detail.fields.currentVersion"), value: versionText },
    { label: t("detail.fields.roadmap"), value: product.roadmapLabel || "—" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCard className="xl:col-span-5" title={t("detail.product360")} titleIcon={Layers}>
          <div className="space-y-4">
            <div className="bg-muted/50 flex flex-wrap items-center justify-between gap-3 rounded-xl px-3.5 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <SaasProductIcon
                  productId={product.code.toLowerCase()}
                  className="text-primary size-7 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-foreground text-base leading-snug font-bold">{product.name}</p>
                  {Boolean(product.description) && (
                    <p className="text-muted-foreground text-xs leading-snug">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
              <StatusBadge tone={STATUS_TONE[statusKey]} dot>
                {t(`status.${statusKey}`)}
              </StatusBadge>
            </div>

            <dl className="divide-border divide-y text-sm">
              {infoRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-foreground font-semibold sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>

            {/* 4 ô thống kê sản phẩm */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Wallet className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.kpi.mrr")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {formatVndCurrency(kpi.mrr ?? 0)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <BarChart3 className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.kpi.arr")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {formatVndCurrency(kpi.arr ?? 0)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Activity className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.usage.activeUsers")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {usage.activeUsers !== null ? formatNumber(usage.activeUsers) : "—"}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <ShieldCheck className="text-success size-3.5 shrink-0" aria-hidden />
                  {t("detail.usage.uptime")}
                </p>
                <p className="text-success mt-1 text-base font-bold tabular-nums">
                  {usage.uptimePercent !== null ? `${formatDecimal(usage.uptimePercent)}%` : "—"}
                </p>
              </div>
            </div>
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-7">
          <SectionCard title={t("detail.packageTitle")} titleIcon={PieChart} stretch>
            <div className="@container my-auto">
              <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
                <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
                  <DonutChart
                    fluid
                    segments={packageSegments}
                    size={160}
                    thickness={30}
                    showPercent
                    ariaLabel={t("detail.packageTitle")}
                    center={
                      <>
                        <span className="text-foreground text-base font-extrabold tabular-nums">
                          {formatVndCurrency(kpi.revenue ?? 0)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("detail.revenueLabel")}
                        </span>
                      </>
                    }
                  />
                </div>
                <div className="min-w-0">
                  {packageSegments.length > 0 ? (
                    <SaasDonutLegend segments={packageSegments} />
                  ) : (
                    <p className="text-muted-foreground text-xs">{t("noData")}</p>
                  )}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title={t("detail.industryTitle")} titleIcon={Building2} stretch>
            <div className="@container my-auto">
              <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
                <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
                  <DonutChart
                    fluid
                    segments={industrySegments}
                    size={160}
                    thickness={30}
                    showPercent
                    ariaLabel={t("detail.industryTitle")}
                    center={
                      <>
                        <span className="text-foreground text-base font-extrabold tabular-nums">
                          {formatNumber(kpi.customers ?? 0)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("chart.customerLabel")}
                        </span>
                      </>
                    }
                  />
                </div>
                <div className="min-w-0">
                  {industrySegments.length > 0 ? (
                    <SaasDonutLegend segments={industrySegments} />
                  ) : (
                    <p className="text-muted-foreground text-xs">{t("noData")}</p>
                  )}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title={t("detail.roadmapCardTitle")}
            titleIcon={GitBranch}
            className="md:col-span-2"
          >
            {roadmapItems.length === 0 ? (
              <p className="text-muted-foreground py-3 text-center text-xs">{t("noData")}</p>
            ) : (
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {roadmapItems.map((item) => {
                  const st = normalizeRoadmapStatus(item.status);
                  return (
                    <li
                      key={`${item.version}-${item.targetDate}`}
                      className="bg-muted/50 flex flex-col justify-between gap-2 rounded-xl p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-foreground text-sm font-bold tabular-nums">
                          {item.version} · {formatDisplayDate(item.targetDate)}
                        </span>
                        <StatusBadge tone={ROADMAP_TONE[st]}>
                          {t(`detail.roadmapStatus.${st}`)}
                        </StatusBadge>
                      </div>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {item.summary}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

/**
 * Section 2 — Customer 360°:
 * 4 nhóm khách hàng (Hiện có · Mới · Cần gia hạn · Ngưng sử dụng) → Lưới thẻ Customer 360° & Drawer chi tiết.
 */
export const SaasCustomer360Section = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const [selectedGroup, setSelectedGroup] = useState<"all" | SaasCustomerGroup>("all");
  const [selectedCustomer, setSelectedCustomer] = useState<SaasCustomerCardDto | null>(null);

  const { customerStatus, customers: allCustomers } = overview;

  const groupCards = [
    {
      key: "active" as const,
      label: t("customerStatus.active"),
      count: customerStatus.active ?? 0,
      icon: Users,
      iconClass: "text-success",
    },
    {
      key: "new" as const,
      label: t("customerStatus.new"),
      count: customerStatus.newCustomers ?? 0,
      icon: UserPlus,
      iconClass: "text-primary",
    },
    {
      key: "renewal" as const,
      label: t("customerStatus.renewal"),
      count: customerStatus.renewalDue ?? 0,
      icon: CalendarClock,
      iconClass: "text-warning",
    },
    {
      key: "churned" as const,
      label: t("customerStatus.churned"),
      count: customerStatus.churned ?? 0,
      icon: UserX,
      iconClass: "text-destructive",
    },
  ];

  const customers =
    selectedGroup === "all"
      ? allCustomers
      : allCustomers.filter((c) => normalizeCustomerGroup(c.groupStatus) === selectedGroup);

  const selectedGroupKey = selectedCustomer
    ? normalizeCustomerGroup(selectedCustomer.groupStatus)
    : "active";

  return (
    <>
      <div className="space-y-5">
        <SectionCard title={t("detail.customerGroupTitle")} titleIcon={Users}>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {groupCards.map((g) => {
              const Icon = g.icon;
              const isSelected = selectedGroup === g.key;
              return (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => setSelectedGroup((prev) => (prev === g.key ? "all" : g.key))}
                  className={cn(
                    "focus-visible:ring-ring flex cursor-pointer flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors outline-none focus-visible:ring-2",
                    isSelected
                      ? "border-primary bg-brand-soft/45"
                      : "border-border bg-muted/40 hover:bg-muted/70",
                  )}
                >
                  <span className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                    <Icon className={cn("size-4 shrink-0", g.iconClass)} aria-hidden />
                    {g.label}
                  </span>
                  <span className="text-foreground mt-2.5 text-2xl leading-tight font-bold tabular-nums">
                    {g.key === "new" ? `+${formatNumber(g.count)}` : formatNumber(g.count)}
                  </span>
                </button>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title={t("detail.customer360ListTitle")} titleIcon={Building2}>
          {customers.length === 0 ? (
            <p className="text-muted-foreground py-4 text-center text-xs">{t("noData")}</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {customers.map((cust) => {
                const groupKey = normalizeCustomerGroup(cust.groupStatus);
                return (
                  <article
                    key={cust.id}
                    className="border-border bg-muted/30 flex flex-col justify-between gap-3 rounded-xl border p-4"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="min-w-0">
                        <h4 className="text-foreground text-sm leading-snug font-bold">
                          {cust.company}
                        </h4>
                        <p className="text-muted-foreground mt-0.5 text-xs">
                          {cust.segment || "—"}
                        </p>
                      </div>
                      <StatusBadge tone={GROUP_TONE[groupKey]} dot className="shrink-0">
                        {t(`customerStatus.${groupKey}`)}
                      </StatusBadge>
                    </div>

                    <dl className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                      <div className="bg-card rounded-lg px-2.5 py-2">
                        <dt className="text-muted-foreground">{t("detail.customerCard.plan")}</dt>
                        <dd className="text-foreground mt-0.5 font-semibold">
                          {cust.planName || "—"}
                        </dd>
                      </div>
                      <div className="bg-card rounded-lg px-2.5 py-2">
                        <dt className="text-muted-foreground">MRR</dt>
                        <dd className="text-foreground mt-0.5 font-bold tabular-nums">
                          {formatVndCurrency(cust.mrr ?? 0)}
                        </dd>
                      </div>
                      <div className="bg-card col-span-2 rounded-lg px-2.5 py-2 sm:col-span-1">
                        <dt className="text-muted-foreground">
                          {t("detail.customer360Fields.revenue")}
                        </dt>
                        <dd className="text-foreground mt-0.5 font-bold tabular-nums">
                          {formatVndCurrency(cust.revenue ?? 0)}
                        </dd>
                      </div>
                    </dl>

                    <div className="border-border/70 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-xs">
                      <span className="text-muted-foreground tabular-nums">
                        {t("detail.customerCard.expiry", {
                          date: cust.expiryDate ? formatDisplayDate(cust.expiryDate) : "—",
                        })}
                      </span>
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedCustomer(cust)}
                        leftIcon={<Eye className="size-3.5" />}
                      >
                        {t("detail.viewCustomer360")}
                      </AppButton>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </SectionCard>
      </div>

      <DetailSheet
        open={Boolean(selectedCustomer)}
        onOpenChange={(open) => {
          if (!open) setSelectedCustomer(null);
        }}
        size="half"
        title={selectedCustomer?.company ?? ""}
        description={selectedCustomer?.segment ?? undefined}
      >
        {Boolean(selectedCustomer) && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StatusBadge tone={GROUP_TONE[selectedGroupKey]} dot>
                {t(`customerStatus.${selectedGroupKey}`)}
              </StatusBadge>
              {Boolean(selectedCustomer!.planName) && (
                <StatusBadge tone="info">{selectedCustomer!.planName}</StatusBadge>
              )}
            </div>

            <dl className="divide-border border-border divide-y border-y text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customerCard.contact")}</dt>
                <dd className="text-foreground font-semibold">
                  {selectedCustomer!.contactName || "—"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">MRR</dt>
                <dd className="text-foreground font-bold tabular-nums">
                  {formatVndCurrency(selectedCustomer!.mrr ?? 0)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.revenue")}</dt>
                <dd className="text-foreground font-bold tabular-nums">
                  {formatVndCurrency(selectedCustomer!.revenue ?? 0)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.products")}</dt>
                <dd className="text-foreground font-semibold">
                  {selectedCustomer!.products || "—"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.projects")}</dt>
                <dd className="text-foreground font-bold tabular-nums">
                  {selectedCustomer!.projects !== null
                    ? formatNumber(selectedCustomer!.projects)
                    : "—"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.since")}</dt>
                <dd className="text-foreground font-semibold tabular-nums">
                  {selectedCustomer!.since ? formatDisplayDate(selectedCustomer!.since) : "—"} –{" "}
                  {selectedCustomer!.expiryDate
                    ? formatDisplayDate(selectedCustomer!.expiryDate)
                    : "—"}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </DetailSheet>
    </>
  );
};

/**
 * Section 3 — P&L:
 * Cơ cấu Lãi/Lỗ + Biểu đồ Doanh thu – Chi phí – Lợi nhuận 12 tháng (dữ liệu thật từ `pnl` & `monthlyFinance`).
 */
export const SaasPnlSection = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const { pnl, monthlyFinance } = overview;

  const pnlLegend: SaasDonutLegendItem[] = [
    {
      label: t("detail.pnl.directCost"),
      value: pnl.directCost ?? 0,
      color: "var(--chart-3)",
      displayValue:
        pnl.directCost !== null
          ? `${formatVndCurrency(pnl.directCost)}${pnl.directCostPercent !== null ? ` (${formatDecimal(pnl.directCostPercent)}%)` : ""}`
          : "—",
    },
    {
      label: t("detail.pnl.opex"),
      value: pnl.opex ?? 0,
      color: "var(--chart-4)",
      displayValue:
        pnl.opex !== null
          ? `${formatVndCurrency(pnl.opex)}${pnl.opexPercent !== null ? ` (${formatDecimal(pnl.opexPercent)}%)` : ""}`
          : "—",
    },
    {
      label: t("detail.pnl.profit"),
      value: Math.max(0, pnl.profit ?? 0),
      color: "var(--chart-2)",
      displayValue:
        pnl.profit !== null
          ? `${formatVndCurrency(pnl.profit)}${pnl.marginPercent !== null ? ` (${formatDecimal(pnl.marginPercent)}%)` : ""}`
          : "—",
    },
  ];
  const pnlDonutSegments = pnlLegend.filter((seg) => seg.value > 0);

  const monthLabels =
    monthlyFinance.length > 0
      ? monthlyFinance.map((m) => `T${m.month}`)
      : Array.from({ length: 12 }, (_, idx) => `T${idx + 1}`);
  const revenueSeries = monthlyFinance.map((m) => toBillionOrNull(m.revenue));
  const costSeries = monthlyFinance.map((m) => toBillionOrNull(m.cost));
  const profitSeries = monthlyFinance.map((m) => toBillionOrNull(m.profit));

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCard stretch className="xl:col-span-5" title={t("detail.pnlTitle")} titleIcon={Coins}>
        <div className="@container flex h-full flex-col justify-between">
          <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
            <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
              <DonutChart
                fluid
                segments={pnlDonutSegments}
                size={165}
                thickness={30}
                showPercent
                ariaLabel={t("detail.pnlTitle")}
                center={
                  <>
                    <span className="text-foreground text-base font-extrabold tabular-nums">
                      {formatVndCurrency(pnl.revenue ?? 0)}
                    </span>
                    <span className="text-muted-foreground text-xs">{t("detail.pnl.revenue")}</span>
                  </>
                }
              />
            </div>
            <div className="min-w-0">
              <SaasDonutLegend segments={pnlLegend} />
            </div>
          </div>

          <div className="border-border mt-4 flex items-center justify-between border-t pt-3 text-xs">
            <span className="text-muted-foreground font-medium">{t("detail.pnl.margin")}</span>
            <span className="text-success text-sm font-bold tabular-nums">
              {pnl.marginPercent !== null ? `${formatDecimal(pnl.marginPercent)}%` : "—"}
            </span>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        className="xl:col-span-7"
        title={t("detail.revenueTitle")}
        titleIcon={ChartColumnIncreasing}
      >
        <ComboChart
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("detail.revenueTitle")}
          labels={monthLabels}
          height={220}
          bars={[
            {
              label: t("detail.pnl.revenue"),
              color: "var(--chart-1)",
              values: revenueSeries,
            },
            {
              label: t("detail.pnl.totalCost"),
              color: "var(--chart-3)",
              values: costSeries,
            },
          ]}
          lines={[
            {
              label: t("detail.pnl.profit"),
              color: "var(--chart-2)",
              values: profitSeries,
            },
          ]}
        />
        <div className="text-muted-foreground mt-2.5 flex flex-nowrap items-center justify-center gap-4 overflow-x-auto text-xs whitespace-nowrap">
          {(
            [
              [t("detail.pnl.revenue"), "var(--chart-1)"],
              [t("detail.pnl.totalCost"), "var(--chart-3)"],
              [t("detail.pnl.profit"), "var(--chart-2)"],
            ] as const
          ).map(([label, color]) => (
            <span key={label} className="inline-flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
              {label}
            </span>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};

/**
 * Section 4 — Dòng tiền & Hồ sơ chứng từ:
 * Đọc trực tiếp `monthlyFinance` (cashIn/cashOut), `contracts` và `documents` từ BE — không bịa số mẫu.
 */
export const SaasCashflowSection = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const { monthlyFinance, contracts, documents } = overview;

  const monthLabels =
    monthlyFinance.length > 0
      ? monthlyFinance.map((m) => `T${m.month}`)
      : Array.from({ length: 12 }, (_, idx) => `T${idx + 1}`);
  const cashInSeries = monthlyFinance.map((m) => toBillionOrNull(m.cashIn));
  const cashOutSeries = monthlyFinance.map((m) => toBillionOrNull(m.cashOut));

  const actualCashInVnd = sumNullableValues(monthlyFinance.map((m) => m.cashIn));
  const actualCashOutVnd = sumNullableValues(monthlyFinance.map((m) => m.cashOut));

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCard
        className="xl:col-span-7"
        title={t("detail.cashflow.barTitle")}
        titleIcon={Wallet}
      >
        <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="bg-muted/50 rounded-xl px-3 py-2.5">
            <p className="text-muted-foreground text-xs">{t("detail.cashflow.actualIn")}</p>
            <p className="text-success mt-0.5 text-base font-bold tabular-nums">
              {actualCashInVnd !== null ? formatVndCurrency(actualCashInVnd) : "—"}
            </p>
          </div>
          <div className="bg-muted/50 rounded-xl px-3 py-2.5">
            <p className="text-muted-foreground text-xs">{t("detail.cashflow.actualOut")}</p>
            <p className="text-foreground mt-0.5 text-base font-bold tabular-nums">
              {actualCashOutVnd !== null ? formatVndCurrency(actualCashOutVnd) : "—"}
            </p>
          </div>
          <div className="bg-muted/50 rounded-xl px-3 py-2.5">
            <p className="text-muted-foreground text-xs">{t("detail.contracts.activeValue")}</p>
            <p className="text-primary mt-0.5 text-base font-bold tabular-nums">
              {contracts.activeValue !== null ? formatVndCurrency(contracts.activeValue) : "—"}
            </p>
          </div>
        </div>

        <ComboChart
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("detail.cashflow.barTitle")}
          labels={monthLabels}
          height={210}
          bars={[
            {
              label: t("detail.cashflow.actualIn"),
              color: "var(--chart-2)",
              values: cashInSeries,
            },
            {
              label: t("detail.cashflow.actualOut"),
              color: "var(--chart-3)",
              values: cashOutSeries,
            },
          ]}
        />

        <div className="text-muted-foreground mt-2.5 flex flex-nowrap items-center justify-center gap-5 overflow-x-auto text-xs whitespace-nowrap">
          <span className="inline-flex shrink-0 items-center gap-1.5">
            <span className="size-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-2)" }} />
            {t("detail.cashflow.actualIn")}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5">
            <span className="size-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-3)" }} />
            {t("detail.cashflow.actualOut")}
          </span>
        </div>
      </SectionCard>

      <SectionCard
        className="xl:col-span-5"
        title={t("detail.cashflow.docsTitle")}
        titleIcon={FileSpreadsheet}
      >
        {documents.length === 0 ? (
          <p className="text-muted-foreground py-4 text-center text-xs">{t("noData")}</p>
        ) : (
          <ul className="divide-border divide-y">
            {documents.map((doc) => (
              <li
                key={doc.kind}
                className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <TruncatedText
                      text={doc.label}
                      lines={1}
                      className="text-foreground text-sm font-medium"
                    />
                    <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
                      {t("detail.cashflow.fileCount", { count: doc.count })}
                    </p>
                  </div>
                </div>
                <StatusBadge tone={doc.count > 0 ? "success" : "neutral"}>
                  {formatNumber(doc.count)}
                </StatusBadge>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
};
