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
import { formatBillionVnd, formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type {
  SaasCustomer360Item,
  SaasCustomerGroup,
  SaasProductItem,
  SaasProductStatus,
  SaasShareItem,
} from "../saas.mock";
import { SaasDonutLegend, type SaasDonutLegendItem } from "./SaasDonutLegend";
import { SaasProductIcon } from "./SaasProductIcon";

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

const MONTH_LABELS = Array.from({ length: 12 }, (_, idx) => `T${idx + 1}`);

export interface SaasPdfDocItem {
  id: string;
  title: string;
  fileName: string;
  codeBadge: string;
  countLabel: string;
  updatedAt: string;
  statusTone: StatusTone;
  statusLabel: string;
  summaryRows: { label: string; value: string }[];
}

const toSegments = (items: readonly SaasShareItem[]): SaasDonutLegendItem[] =>
  items.map((item, index) => ({
    label: item.label,
    value: item.value,
    color: CHART_COLORS[index % CHART_COLORS.length],
    displayValue: `${formatNumber(item.value)}%`,
  }));

/**
 * Section 1 — Product 360°:
 * Thông tin sản phẩm + Bảng giá (cơ cấu gói cước) + Phân loại theo ngành + Thống kê vận hành & Roadmap.
 */
export const SaasProduct360Section = ({
  product,
  periodScale,
}: {
  product: SaasProductItem;
  periodScale: number;
}) => {
  const t = useTranslations("saas");
  // shortcut: BE chưa có MRR/ARR, phiên bản, người dùng, số khách hàng theo sản phẩm — 2 thẻ này luôn có số mẫu nên luôn gắn mock.
  const packageSegments = toSegments(product.packageMix);
  const industrySegments = toSegments(product.industryMix);

  const scaledMrr = Math.round(product.mrrMillion * 10) / 10;
  const scaledArr = Math.round(product.arrBillion * 100) / 100;
  const scaledRev = Math.round(product.revenueBillion * periodScale * 100) / 100;

  const infoRows = [
    { label: t("detail.fields.code"), value: product.code },
    { label: t("detail.fields.group"), value: product.group },
    { label: t("detail.fields.pricingModel"), value: product.pricingModel },
    {
      label: t("detail.fields.currentVersion"),
      value: `${product.version} (${product.versionDate})`,
    },
    { label: t("detail.fields.roadmap"), value: product.roadmap },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCard
          mock
          className="xl:col-span-5"
          title={t("detail.product360")}
          titleIcon={Layers}
        >
          <div className="space-y-4">
            <div className="bg-muted/50 flex flex-wrap items-center justify-between gap-3 rounded-xl px-3.5 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <SaasProductIcon productId={product.id} className="text-primary size-7 shrink-0" />
                <div className="min-w-0">
                  <p className="text-foreground text-base leading-snug font-bold">{product.name}</p>
                  <p className="text-muted-foreground text-xs leading-snug">
                    {product.description}
                  </p>
                </div>
              </div>
              <StatusBadge tone={STATUS_TONE[product.status]} dot>
                {t(`status.${product.status}`)}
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
                  {t("kpi.millionValue", { value: formatDecimal(scaledMrr) })}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <BarChart3 className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.kpi.arr")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {formatBillionVnd(scaledArr)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Activity className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.usage.activeUsers")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {formatNumber(product.usage.activeUsers)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <ShieldCheck className="text-success size-3.5 shrink-0" aria-hidden />
                  {t("detail.usage.uptime")}
                </p>
                <p className="text-success mt-1 text-base font-bold tabular-nums">
                  {formatDecimal(product.usage.uptimePercent)}%
                </p>
              </div>
            </div>
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-7">
          {/* shortcut: BE chưa tách gói thuê bao (Professional/Standard/Basic) — hiển thị cơ cấu gói mẫu kèm data-mock. */}
          <SectionCard title={t("detail.packageTitle")} titleIcon={PieChart} mock stretch>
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
                          {formatBillionVnd(scaledRev)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("detail.revenueLabel")}
                        </span>
                      </>
                    }
                  />
                </div>
                <div className="min-w-0">
                  <SaasDonutLegend segments={packageSegments} />
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title={t("detail.industryTitle")} titleIcon={Building2} mock stretch>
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
                          {formatNumber(product.customers)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {t("chart.customerLabel")}
                        </span>
                      </>
                    }
                  />
                </div>
                <div className="min-w-0">
                  <SaasDonutLegend segments={industrySegments} />
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title={t("detail.roadmapCardTitle")}
            titleIcon={GitBranch}
            mock
            className="md:col-span-2"
          >
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {product.roadmapItems.map((item) => (
                <li
                  key={item.version}
                  className="bg-muted/50 flex flex-col justify-between gap-2 rounded-xl p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-foreground text-sm font-bold tabular-nums">
                      {item.version} · {item.targetDate}
                    </span>
                    <StatusBadge tone={ROADMAP_TONE[item.status]}>
                      {t(`detail.roadmapStatus.${item.status}`)}
                    </StatusBadge>
                  </div>
                  <p className="text-muted-foreground text-xs leading-relaxed">{item.summary}</p>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

/**
 * Section 2 — Customer 360°:
 * Luồng chuẩn BOD: 4 nhóm khách hàng (Hiện tại · Mới · Cần gia hạn · Ngưng sử dụng) → Lưới thẻ Customer 360° & Drawer chi tiết.
 */
export const SaasCustomer360Section = ({ product }: { product: SaasProductItem }) => {
  const t = useTranslations("saas");
  const [selectedGroup, setSelectedGroup] = useState<"all" | SaasCustomerGroup>("all");
  const [selectedCustomer, setSelectedCustomer] = useState<SaasCustomer360Item | null>(null);

  const groupCards = [
    {
      key: "active" as const,
      label: t("customerStatus.active"),
      count: product.customers,
      icon: Users,
      iconClass: "text-success",
    },
    {
      key: "new" as const,
      label: t("customerStatus.new"),
      count: product.newCustomersYtd,
      icon: UserPlus,
      iconClass: "text-primary",
    },
    {
      key: "renewal" as const,
      label: t("customerStatus.renewal"),
      count: product.renewalDue,
      icon: CalendarClock,
      iconClass: "text-warning",
    },
    {
      key: "churned" as const,
      label: t("customerStatus.churned"),
      count: product.churned,
      icon: UserX,
      iconClass: "text-destructive",
    },
  ];

  const customers =
    selectedGroup === "all"
      ? product.customerDirectory
      : product.customerDirectory.filter((c) => c.groupStatus === selectedGroup);

  return (
    <>
      <div className="space-y-5">
        {/* Hàng trên: 4 Group khách hàng bấm lọc */}
        <SectionCard title={t("detail.customerGroupTitle")} titleIcon={Users} mock>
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

        {/* Hàng dưới: Danh sách thẻ Customer 360° */}
        <SectionCard title={t("detail.customer360ListTitle")} titleIcon={Building2} mock>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {customers.map((cust) => (
              <article
                key={cust.id}
                className="border-border bg-muted/30 flex flex-col justify-between gap-3 rounded-xl border p-4"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <h4 className="text-foreground text-sm leading-snug font-bold">
                      {cust.company}
                    </h4>
                    <p className="text-muted-foreground mt-0.5 text-xs">{cust.segment}</p>
                  </div>
                  <StatusBadge tone={GROUP_TONE[cust.groupStatus]} dot className="shrink-0">
                    {t(`customerStatus.${cust.groupStatus}`)}
                  </StatusBadge>
                </div>

                <dl className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                  <div className="bg-card rounded-lg px-2.5 py-2">
                    <dt className="text-muted-foreground">{t("detail.customerCard.plan")}</dt>
                    <dd className="text-foreground mt-0.5 font-semibold">{cust.planName}</dd>
                  </div>
                  <div className="bg-card rounded-lg px-2.5 py-2">
                    <dt className="text-muted-foreground">MRR</dt>
                    <dd className="text-foreground mt-0.5 font-bold tabular-nums">
                      {t("kpi.millionValue", { value: formatDecimal(cust.mrrMillion) })}
                    </dd>
                  </div>
                  <div className="bg-card col-span-2 rounded-lg px-2.5 py-2 sm:col-span-1">
                    <dt className="text-muted-foreground">
                      {t("detail.customer360Fields.revenue")}
                    </dt>
                    <dd className="text-foreground mt-0.5 font-bold tabular-nums">
                      {formatBillionVnd(cust.revenueBillion)}
                    </dd>
                  </div>
                </dl>

                <div className="border-border/70 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-xs">
                  <span className="text-muted-foreground tabular-nums">
                    {t("detail.customerCard.expiry", { date: cust.expiryDate })}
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
            ))}
          </div>
        </SectionCard>
      </div>

      <DetailSheet
        open={Boolean(selectedCustomer)}
        onOpenChange={(open) => {
          if (!open) setSelectedCustomer(null);
        }}
        size="half"
        title={selectedCustomer?.company ?? ""}
        description={selectedCustomer?.segment}
      >
        {Boolean(selectedCustomer) && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StatusBadge tone={GROUP_TONE[selectedCustomer!.groupStatus]} dot>
                {t(`customerStatus.${selectedCustomer!.groupStatus}`)}
              </StatusBadge>
              <StatusBadge tone="info">{selectedCustomer!.planName}</StatusBadge>
            </div>

            <dl className="divide-border border-border divide-y border-y text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customerCard.contact")}</dt>
                <dd className="text-foreground font-semibold">{selectedCustomer!.contactName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">MRR</dt>
                <dd className="text-foreground font-bold tabular-nums">
                  {t("kpi.millionValue", { value: formatDecimal(selectedCustomer!.mrrMillion) })}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.revenue")}</dt>
                <dd className="text-foreground font-bold tabular-nums">
                  {formatBillionVnd(selectedCustomer!.revenueBillion)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.products")}</dt>
                <dd className="text-foreground font-semibold">{selectedCustomer!.products}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.projects")}</dt>
                <dd className="text-foreground font-bold tabular-nums">
                  {selectedCustomer!.projects}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">{t("detail.customer360Fields.since")}</dt>
                <dd className="text-foreground font-semibold tabular-nums">
                  {selectedCustomer!.since} – {selectedCustomer!.expiryDate}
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
 * Biểu đồ tròn cơ cấu Lãi/Lỗ sản phẩm SaaS + Biểu đồ cột/đường Doanh thu – Chi phí – Biên LN 12 tháng.
 */
export const SaasPnlSection = ({
  product,
  periodScale,
}: {
  product: SaasProductItem;
  periodScale: number;
}) => {
  const t = useTranslations("saas");
  const rev = Math.round(product.pnl.revenueBillion * periodScale * 100) / 100;
  const directCost = Math.round(product.pnl.directCostBillion * periodScale * 100) / 100;
  const opex = Math.round(product.pnl.opexBillion * periodScale * 100) / 100;
  const profit = Math.max(0, Math.round((rev - directCost - opex) * 100) / 100);

  const pnlSegments: SaasDonutLegendItem[] = [
    {
      label: t("detail.pnl.directCost"),
      value: directCost,
      color: "var(--chart-3)",
      displayValue: `${formatBillionVnd(directCost)} (${formatDecimal(product.pnl.directCostPercent)}%)`,
    },
    {
      label: t("detail.pnl.opex"),
      value: opex,
      color: "var(--chart-4)",
      displayValue: `${formatBillionVnd(opex)} (${formatDecimal(product.pnl.opexPercent)}%)`,
    },
    {
      label: t("detail.pnl.profit"),
      value: profit,
      color: "var(--chart-2)",
      displayValue: `${formatBillionVnd(profit)} (${formatDecimal(product.pnl.marginPercent)}%)`,
    },
  ];

  const costRatio = 1 - product.pnl.marginPercent / 100;
  const monthlyCostSeries = product.monthlyRevenueBillion.map(
    (v) => Math.round(v * costRatio * 100) / 100,
  );
  const monthlyProfitSeries = product.monthlyRevenueBillion.map((v, i) =>
    Math.max(0, Math.round((v - (monthlyCostSeries[i] ?? 0)) * 100) / 100),
  );

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCard
        mock
        stretch
        className="xl:col-span-5"
        title={t("detail.pnlTitle")}
        titleIcon={Coins}
      >
        <div className="@container flex h-full flex-col justify-between">
          <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
            <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
              <DonutChart
                fluid
                segments={pnlSegments}
                size={165}
                thickness={30}
                showPercent
                ariaLabel={t("detail.pnlTitle")}
                center={
                  <>
                    <span className="text-foreground text-base font-extrabold tabular-nums">
                      {formatBillionVnd(rev)}
                    </span>
                    <span className="text-muted-foreground text-xs">{t("detail.pnl.revenue")}</span>
                  </>
                }
              />
            </div>
            <div className="min-w-0">
              <SaasDonutLegend segments={pnlSegments} />
            </div>
          </div>

          <div className="border-border mt-4 flex items-center justify-between border-t pt-3 text-xs">
            <span className="text-muted-foreground font-medium">{t("detail.pnl.margin")}</span>
            <span className="text-success text-sm font-bold tabular-nums">
              {formatDecimal(product.pnl.marginPercent)}%
            </span>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        mock
        className="xl:col-span-7"
        title={t("detail.revenueTitle")}
        titleIcon={ChartColumnIncreasing}
      >
        <ComboChart
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("detail.revenueTitle")}
          labels={MONTH_LABELS}
          height={220}
          bars={[
            {
              label: t("detail.pnl.revenue"),
              color: "var(--chart-1)",
              values: [...product.monthlyRevenueBillion],
            },
            {
              label: t("detail.pnl.totalCost"),
              color: "var(--chart-3)",
              values: monthlyCostSeries,
            },
          ]}
          lines={[
            {
              label: t("detail.pnl.profit"),
              color: "var(--chart-2)",
              values: monthlyProfitSeries,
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
 * Section 4 — Dòng tiền:
 * Biểu đồ cột Thực thu & Thực chi thuê bao 12 tháng + Hồ sơ chứng từ PDF (Hợp đồng, Phụ lục, BBNT, Hóa đơn).
 */
export const SaasCashflowSection = ({
  product,
  periodScale,
  year,
}: {
  product: SaasProductItem;
  periodScale: number;
  year: number;
}) => {
  const t = useTranslations("saas");
  const [selectedDoc, setSelectedDoc] = useState<SaasPdfDocItem | null>(null);

  const cashInSeries = product.monthlyRevenueBillion.map((v) => Math.round(v * 0.94 * 100) / 100);
  const costRatio = 1 - product.pnl.marginPercent / 100;
  const cashOutSeries = product.monthlyRevenueBillion.map(
    (v) => Math.round(v * costRatio * 0.92 * 100) / 100,
  );

  const actualCashIn = Math.round(product.pnl.revenueBillion * 0.94 * periodScale * 100) / 100;
  const actualCashOut =
    Math.round(
      (product.pnl.directCostBillion + product.pnl.opexBillion) * 0.92 * periodScale * 100,
    ) / 100;
  const upcomingRenewal =
    Math.round(product.contracts.activeValueBillion * 0.18 * periodScale * 100) / 100;

  const pdfDocs: SaasPdfDocItem[] = [
    {
      id: "saas-doc-contract",
      title: t("detail.cashflow.docs.contract", { name: product.name }),
      fileName: `HD_ThueBao_${product.code}_${year}.pdf`,
      codeBadge: "HĐ SaaS",
      countLabel: t("detail.cashflow.fileCount", { count: product.contracts.active }),
      updatedAt: `01/12/${year}`,
      statusTone: "success",
      statusLabel: t("detail.cashflow.activeStatus"),
      summaryRows: [
        { label: t("detail.contracts.active"), value: String(product.contracts.active) },
        {
          label: t("detail.contracts.activeValue"),
          value: formatBillionVnd(product.contracts.activeValueBillion),
        },
        { label: t("detail.fields.pricingModel"), value: product.pricingModel },
      ],
    },
    {
      id: "saas-doc-addendum",
      title: t("detail.cashflow.docs.addendum", { name: product.name }),
      fileName: `PL_BangGia_${product.code}_${year}.pdf`,
      codeBadge: "PL · SLA",
      countLabel: t("detail.cashflow.fileCount", {
        count: product.documents[1]?.count ?? 3,
      }),
      updatedAt: `15/11/${year}`,
      statusTone: "info",
      statusLabel: t("detail.cashflow.activeStatus"),
      summaryRows: [
        { label: t("detail.fields.currentVersion"), value: product.version },
        {
          label: t("detail.usage.uptime"),
          value: `${formatDecimal(product.usage.uptimePercent)}%`,
        },
        {
          label: t("detail.kpi.mrr"),
          value: t("kpi.millionValue", { value: formatDecimal(product.mrrMillion) }),
        },
      ],
    },
    {
      id: "saas-doc-acceptance",
      title: t("detail.cashflow.docs.acceptance", { name: product.name }),
      fileName: `BBNT_DichVu_${product.code}_${year}.pdf`,
      codeBadge: "BBNT",
      countLabel: t("detail.cashflow.fileCount", {
        count: product.documents[2]?.count ?? 6,
      }),
      updatedAt: `25/11/${year}`,
      statusTone: "success",
      statusLabel: t("detail.cashflow.confirmedStatus"),
      summaryRows: [
        { label: t("detail.cashflow.actualIn"), value: formatBillionVnd(actualCashIn) },
        { label: t("detail.kpi.customers"), value: formatNumber(product.customers) },
        { label: t("detail.kpi.renewalDue"), value: formatNumber(product.renewalDue) },
      ],
    },
    {
      id: "saas-doc-invoice",
      title: t("detail.cashflow.docs.invoice", { name: product.name }),
      fileName: `HoaDon_ChungTu_${product.code}_${year}.pdf`,
      codeBadge: "HĐGTGT",
      countLabel: t("detail.cashflow.fileCount", {
        count: product.documents[3]?.count ?? 10,
      }),
      updatedAt: `30/11/${year}`,
      statusTone: "warning",
      statusLabel: t("detail.cashflow.reconcilingStatus"),
      summaryRows: [
        { label: t("detail.cashflow.actualIn"), value: formatBillionVnd(actualCashIn) },
        { label: t("detail.cashflow.actualOut"), value: formatBillionVnd(actualCashOut) },
        { label: t("detail.cashflow.upcomingRenewal"), value: formatBillionVnd(upcomingRenewal) },
      ],
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCard
          mock
          className="xl:col-span-7"
          title={t("detail.cashflow.barTitle")}
          titleIcon={Wallet}
        >
          <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="bg-muted/50 rounded-xl px-3 py-2.5">
              <p className="text-muted-foreground text-xs">{t("detail.cashflow.actualIn")}</p>
              <p className="text-success mt-0.5 text-base font-bold tabular-nums">
                {formatBillionVnd(actualCashIn)}
              </p>
            </div>
            <div className="bg-muted/50 rounded-xl px-3 py-2.5">
              <p className="text-muted-foreground text-xs">{t("detail.cashflow.actualOut")}</p>
              <p className="text-foreground mt-0.5 text-base font-bold tabular-nums">
                {formatBillionVnd(actualCashOut)}
              </p>
            </div>
            <div className="bg-muted/50 rounded-xl px-3 py-2.5">
              <p className="text-muted-foreground text-xs">
                {t("detail.cashflow.upcomingRenewal")}
              </p>
              <p className="text-primary mt-0.5 text-base font-bold tabular-nums">
                {formatBillionVnd(upcomingRenewal)}
              </p>
            </div>
          </div>

          <ComboChart
            xAxis="month"
            yAxis="billionVnd"
            ariaLabel={t("detail.cashflow.barTitle")}
            labels={MONTH_LABELS}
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
          mock
          className="xl:col-span-5"
          title={t("detail.cashflow.docsTitle")}
          titleIcon={FileSpreadsheet}
        >
          <ul className="divide-border divide-y">
            {pdfDocs.map((doc) => (
              <li
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <TruncatedText
                      text={doc.title}
                      lines={1}
                      className="text-foreground text-sm font-medium"
                    />
                    <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs tabular-nums">
                      <span>{doc.codeBadge}</span>
                      <span>{doc.countLabel}</span>
                      <span>{doc.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge tone={doc.statusTone} dot>
                    {doc.statusLabel}
                  </StatusBadge>
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedDoc(doc)}
                    leftIcon={<Eye className="size-3.5" />}
                  >
                    {t("detail.cashflow.viewPdf")}
                  </AppButton>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <DetailSheet
        open={Boolean(selectedDoc)}
        onOpenChange={(open) => {
          if (!open) setSelectedDoc(null);
        }}
        size="half"
        title={selectedDoc?.title ?? ""}
        description={selectedDoc ? `${selectedDoc.fileName} (${selectedDoc.codeBadge})` : undefined}
      >
        {Boolean(selectedDoc) && (
          <div className="space-y-5">
            <div className="border-border flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-xs">
              <span className="text-muted-foreground">
                {t("detail.cashflow.updatedLabel")}:{" "}
                <strong className="text-foreground font-semibold tabular-nums">
                  {selectedDoc!.updatedAt}
                </strong>
              </span>
              <StatusBadge tone={selectedDoc!.statusTone} dot>
                {selectedDoc!.statusLabel}
              </StatusBadge>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-muted-foreground text-xs font-medium">{product.name}</p>
                  <h3 className="text-foreground mt-0.5 text-base font-bold">
                    {selectedDoc!.title}
                  </h3>
                </div>
                <StatusBadge tone="info">{selectedDoc!.fileName}</StatusBadge>
              </div>

              <dl className="divide-border border-border divide-y border-y text-sm">
                {selectedDoc!.summaryRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="text-foreground font-bold tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-muted-foreground text-xs leading-relaxed">
                {t("detail.cashflow.placeholderHint")}
              </p>
            </div>
          </div>
        )}
      </DetailSheet>
    </>
  );
};
