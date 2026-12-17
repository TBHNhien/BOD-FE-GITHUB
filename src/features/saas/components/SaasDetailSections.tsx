"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { useState } from "react";
import {
  BarChart3,
  Building2,
  ChartColumnIncreasing,
  Coins,
  Layers,
  PieChart,
  Percent,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { LegendDonutCard, PortfolioFinanceRow, type LegendRow } from "@/features/project-base";
import {
  ComboChart,
  SectionCard,
  SeriesLegend,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  type StatusTone,
} from "@/shared/components";
import { formatBillionVnd, formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { SaasCustomerGroup, SaasProductStatus } from "../saas.mock";
import type { SaasMixItemDto, SaasProductOverviewResponse } from "../types/saas.type";
import { formatSaasFinancialAmount } from "../utils/saas-financials";
import { SaasCustomerCard } from "./SaasCustomerCard";
import { SaasContractDocuments } from "./SaasContractDocuments";
import { mapSaasProductStatus } from "./SaasProductCard";
import { SaasProductIcon } from "./SaasProductIcon";

const BILLION = 1_000_000_000;

const formatMoney = (amount: number | null | undefined): string =>
  formatBillionVnd((amount ?? 0) / BILLION);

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

const normalizeCustomerGroup = (raw: string): SaasCustomerGroup => {
  const upper = raw.toUpperCase();
  if (upper === "NEW") return "new";
  if (upper === "RENEWAL") return "renewal";
  if (upper === "CHURNED") return "churned";
  return "active";
};

const toMixRows = (items: readonly SaasMixItemDto[]): LegendRow[] =>
  items
    .filter((item) => item.value > 0)
    .map((item) => ({
      label: item.label,
      value: item.value,
      text: "—",
      share: `${formatDecimal(item.value)}%`,
    }));

const toBillionOrNull = (value: number | null | undefined): number | null =>
  value === null || value === undefined || !Number.isFinite(value)
    ? null
    : Math.round((value / BILLION) * 1000) / 1000;

/**
 * Section 1 — Product 360°:
 * Thông tin sản phẩm + Cơ cấu gói cước + Phân loại theo ngành (`GET /api/v1/saas/products/{id}/overview`).
 */
export const SaasProduct360Section = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const { product, kpi, packageMix, industryMix } = overview;

  const statusKey = mapSaasProductStatus(product.status);
  const packageRows = toMixRows(packageMix);
  const industryRows = toMixRows(industryMix);

  const infoRows = [
    { label: t("detail.fields.group"), value: product.group || "—" },
    { label: t("detail.fields.pricingModel"), value: product.pricingModel || "—" },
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

            {/* 2 ô thống kê sản phẩm */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Wallet className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.kpi.mrr")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {formatMoney(kpi.mrr ?? 0)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <BarChart3 className="text-primary size-3.5 shrink-0" aria-hidden />
                  {t("detail.kpi.arr")}
                </p>
                <p className="text-foreground mt-1 text-base font-bold tabular-nums">
                  {formatMoney(kpi.arr ?? 0)}
                </p>
              </div>
            </div>
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-7">
          <LegendDonutCard
            title={t("detail.packageTitle")}
            titleIcon={PieChart}
            ariaLabel={t("detail.packageTitle")}
            rows={packageRows}
            legendLayout="below-split"
            center={
              <>
                <span className="text-foreground text-lg font-extrabold tabular-nums">
                  {formatSaasFinancialAmount(kpi.revenue)}
                </span>
                <span className="text-muted-foreground text-xs">{t("detail.revenueLabel")}</span>
              </>
            }
          />
          <LegendDonutCard
            title={t("detail.industryTitle")}
            titleIcon={Building2}
            ariaLabel={t("detail.industryTitle")}
            rows={industryRows}
            legendLayout="below-split"
            center={
              <>
                <span className="text-foreground text-lg font-extrabold tabular-nums">
                  {kpi.customers == null ? "—" : formatNumber(kpi.customers)}
                </span>
                <span className="text-muted-foreground text-xs">{t("chart.customerLabel")}</span>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Section 2 — Customer 360°:
 * 4 nhóm khách hàng (Hiện có · Mới · Cần gia hạn · Ngưng sử dụng) → Lưới thẻ thông tin khách hàng.
 */
export const SaasCustomer360Section = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const [selectedGroup, setSelectedGroup] = useState<"all" | SaasCustomerGroup>("all");

  const { customerStatus, customers: allCustomers } = overview;

  const groups = [
    { key: "all" as const, label: t("detail.customerFilterAll"), count: null },
    {
      key: "active" as const,
      label: t("customerStatus.short.active"),
      count: customerStatus.active,
    },
    {
      key: "new" as const,
      label: t("customerStatus.short.new"),
      count: customerStatus.newCustomers,
    },
    {
      key: "renewal" as const,
      label: t("customerStatus.short.renewal"),
      count: customerStatus.renewalDue,
    },
    {
      key: "churned" as const,
      label: t("customerStatus.short.churned"),
      count: customerStatus.churned,
    },
  ];

  const customers =
    selectedGroup === "all"
      ? allCustomers
      : allCustomers.filter((c) => normalizeCustomerGroup(c.groupStatus) === selectedGroup);

  return (
    <Tabs
      value={selectedGroup}
      onValueChange={(value) => {
        const group = groups.find((item) => item.key === value);
        if (group) setSelectedGroup(group.key);
      }}
      className="space-y-5"
    >
      <div className="max-w-full min-w-0 overflow-x-auto">
        <TabsList
          aria-label={t("detail.customerGroupTitle")}
          className="w-max flex-nowrap whitespace-nowrap"
        >
          {groups.map((group) => (
            <TabsTrigger
              key={group.key}
              value={group.key}
              disabled={group.count === 0 && selectedGroup !== group.key}
            >
              {group.label}
              {group.key !== "all" && (
                <span className="tabular-nums">
                  ({group.count == null ? "—" : formatNumber(group.count)})
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <TabsContent value={selectedGroup}>
        <section aria-label={t("detail.customer360ListTitle")}>
          {customers.length === 0 ? (
            <p className="text-muted-foreground py-4 text-center text-sm">{t("noData")}</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {customers.map((customer) => {
                const group = normalizeCustomerGroup(customer.groupStatus);
                return (
                  <SaasCustomerCard
                    key={customer.id}
                    customer={customer}
                    group={group}
                    tone={GROUP_TONE[group]}
                  />
                );
              })}
            </div>
          )}
        </section>
      </TabsContent>
    </Tabs>
  );
};

/** Tổng Quan Tài Chính và biến động thực thu, chi phí, lợi nhuận theo tháng. */
export const SaasPnlSection = ({ overview }: { overview: SaasProductOverviewResponse }) => {
  const t = useTranslations("saas");
  const { financials, monthlyFinance } = overview;
  const rows = [
    { icon: Layers, label: t("pnl.contractValue"), value: financials?.contractValue },
    {
      icon: Coins,
      label: t("pnl.totalCost"),
      value: financials?.totalCost,
      note:
        financials && !financials.isCostComplete
          ? t("pnl.missingCost", { count: financials.missingCostCount })
          : undefined,
    },
    {
      icon: ChartColumnIncreasing,
      label: t("pnl.collectedAmount"),
      value: financials?.collectedAmount,
    },
    { icon: Percent, label: t("pnl.profit"), value: financials?.profit },
  ];

  const monthLabels =
    monthlyFinance.length > 0
      ? monthlyFinance.map((m) => `T${m.month}`)
      : Array.from({ length: 12 }, (_, idx) => `T${idx + 1}`);
  const revenueSeries = monthlyFinance.map((m) => toBillionOrNull(m.cashIn));
  const costSeries = monthlyFinance.map((m) => toBillionOrNull(m.cost));
  const profitSeries = monthlyFinance.map((m) => toBillionOrNull(m.profit));

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCard className="xl:col-span-5" title={t("pnl.summaryTitle")} titleIcon={Coins}>
        <div className="space-y-2.5">
          {rows.map(({ value, ...row }) => (
            <PortfolioFinanceRow
              key={row.label}
              {...row}
              value={formatSaasFinancialAmount(value)}
            />
          ))}
        </div>
      </SectionCard>

      <SectionCard
        className="xl:col-span-7"
        title={t("pnl.chartTitle")}
        titleIcon={ChartColumnIncreasing}
      >
        <ComboChart
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("pnl.chartTitle")}
          labels={monthLabels}
          height={220}
          bars={[
            {
              label: t("pnl.collected"),
              color: CHART_PALETTE[0],
              values: revenueSeries,
            },
            {
              label: t("detail.pnl.totalCost"),
              color: CHART_PALETTE[1],
              values: costSeries,
            },
          ]}
          lines={[
            {
              label: t("detail.pnl.profit"),
              color: CHART_PALETTE[2],
              values: profitSeries,
            },
          ]}
        />
        <div className="mx-auto mt-2.5 w-fit max-w-full">
          <SeriesLegend
            items={[
              { label: t("pnl.collected"), color: CHART_PALETTE[0] },
              { label: t("pnl.cost"), color: CHART_PALETTE[1] },
              { label: t("pnl.profit"), color: CHART_PALETTE[2] },
            ]}
          />
        </div>
      </SectionCard>
    </div>
  );
};

/** Contract 360°: hồ sơ của sản phẩm. */
export const SaasContractSection = ({ overview }: { overview: SaasProductOverviewResponse }) => (
  <SaasContractDocuments documents={overview.documents} />
);
