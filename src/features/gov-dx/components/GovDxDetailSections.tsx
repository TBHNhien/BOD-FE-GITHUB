"use client";

import {
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  ChartPie,
  Coins,
  FolderKanban,
  Hash,
  Layers,
  MapPin,
  Percent,
  Target,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { DxProvinceSummary, DxRevenueSummary } from "@/features/digital-transform-revenue";
import { SectionCard } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import { GovDxFinanceSummary } from "./GovDxFinanceSummary";
import { GovDxLegendDonutCard } from "./GovDxLegendDonutCard";

const BILLION = 1_000_000_000;

const Mini = ({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) => (
  <div className="bg-muted/50 flex items-center gap-2.5 rounded-xl px-3 py-2.5">
    <Icon aria-hidden className="text-primary size-4 shrink-0" />
    <div className="min-w-0">
      <p className="text-foreground text-sm leading-tight font-bold tabular-nums sm:text-base">
        {value}
      </p>
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
    </div>
  </div>
);

const Center = ({ value, label }: { value: string; label: string }) => (
  <>
    <span className="text-foreground max-w-full text-lg leading-tight font-extrabold break-words tabular-nums">
      {value}
    </span>
    <span className="text-muted-foreground text-xs">{label}</span>
  </>
);

const initials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return (words[0] ?? "KH").slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
};

/**
 * Section 1 — Province 360°: mã/tên tỉnh, partner, kỳ báo cáo, tỷ trọng & số dự án.
 */
export const GovDxProvince360Section = ({
  province,
  summary,
}: {
  province: DxProvinceSummary;
  summary: DxRevenueSummary;
}) => {
  const t = useTranslations("govDx.detail");
  const period =
    summary.from && summary.to
      ? `${formatDisplayDate(summary.from)} – ${formatDisplayDate(summary.to)}`
      : "—";

  const fields: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Hash, label: t("p360.code"), value: province.provinceCode || "—" },
    { icon: MapPin, label: t("p360.name"), value: province.provinceName },
    { icon: Building2, label: t("p360.partner"), value: province.partnerName || "—" },
    {
      icon: Layers,
      label: t("p360.partnerCode"),
      value: province.partnerCode || "—",
    },
    {
      icon: FolderKanban,
      label: t("p360.projectCount"),
      value: formatNumber(province.projectCount),
    },
    { icon: CalendarDays, label: t("p360.period"), value: period },
    {
      icon: CalendarDays,
      label: t("p360.cutoff"),
      value: formatDisplayDate(summary.cutoffDate),
    },
    {
      icon: Percent,
      label: t("p360.share"),
      value: `${formatDecimal(province.percentage)}%`,
    },
  ];

  return (
    <SectionCard title={t("p360.cardTitle")} titleIcon={MapPin}>
      <dl className="divide-border divide-y text-sm">
        {fields.map((f) => (
          <div
            key={f.label}
            className="flex flex-col gap-1 py-2.5 first:pt-0 sm:flex-row sm:items-start sm:gap-3"
          >
            <dt className="text-muted-foreground flex shrink-0 items-center gap-2 sm:w-40">
              <f.icon aria-hidden className="text-primary size-4 shrink-0" />
              {f.label}
            </dt>
            <dd className="text-foreground min-w-0 flex-1 leading-snug font-medium wrap-anywhere">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
};

/**
 * Section 2 — Khách hàng / Partner gắn tỉnh + quan hệ tài chính + donut doanh thu theo dự án.
 */
export const GovDxPartnerSection = ({ province }: { province: DxProvinceSummary }) => {
  const t = useTranslations("govDx.detail");
  const partnerName = province.partnerName || province.provinceName;
  const projects = province.projects;
  const revenueTotal = projects.reduce((sum, p) => sum + p.revenue, 0);
  const slices = projects.filter((p) => p.revenue > 0);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
      <SectionCard
        className="lg:col-span-2 xl:col-span-4 2xl:col-span-5"
        title={t("partner.title", { name: partnerName })}
        titleIcon={Building2}
      >
        <div className="@container">
          <div className="flex flex-col gap-4 @min-[24rem]:flex-row">
            <span className="border-border bg-muted/60 text-foreground flex size-16 shrink-0 items-center justify-center rounded-2xl border text-xl font-extrabold @min-[24rem]:size-20 @min-[24rem]:text-2xl">
              {initials(partnerName)}
            </span>
            <ul className="min-w-0 flex-1 space-y-1.5 text-sm">
              <li className="flex items-start gap-2">
                <Hash aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <span className="text-foreground leading-snug wrap-anywhere">
                  <span className="text-muted-foreground">{t("partner.code")}: </span>
                  {province.partnerCode || "—"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <span className="text-foreground leading-snug wrap-anywhere">
                  <span className="text-muted-foreground">{t("partner.province")}: </span>
                  {province.provinceName}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Layers aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <span className="text-foreground leading-snug wrap-anywhere">
                  <span className="text-muted-foreground">{t("partner.id")}: </span>
                  {formatNumber(province.partnerId)}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        className="lg:col-span-1 xl:col-span-4 2xl:col-span-3"
        title={t("relation.title")}
        titleIcon={Layers}
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Mini
            icon={FolderKanban}
            value={formatNumber(province.projectCount)}
            label={t("relation.projects")}
          />
          <Mini
            icon={Coins}
            value={formatVndCurrency(province.contractValue)}
            label={t("relation.contract")}
          />
          <Mini
            icon={ChartColumnIncreasing}
            value={formatVndCurrency(province.revenue)}
            label={t("relation.revenue")}
          />
          <Mini
            icon={Wallet}
            value={formatVndCurrency(province.collectedAmount)}
            label={t("relation.collected")}
          />
        </div>
      </SectionCard>

      {revenueTotal > 0 && slices.length > 0 ? (
        <GovDxLegendDonutCard
          className="lg:col-span-1 xl:col-span-4 2xl:col-span-4"
          title={t("portfolio.title")}
          titleIcon={ChartPie}
          ariaLabel={t("portfolio.aria")}
          rows={slices.map((p) => ({
            label: p.name,
            value: p.revenue,
            text: `${formatVndCurrency(p.revenue)} (${formatDecimal(
              revenueTotal > 0 ? (p.revenue / revenueTotal) * 100 : 0,
            )}%)`,
          }))}
          center={
            <Center
              value={formatBillionVnd(revenueTotal / BILLION)}
              label={t("portfolio.center")}
            />
          }
        />
      ) : (
        <SectionCard
          className="lg:col-span-1 xl:col-span-4 2xl:col-span-4"
          title={t("portfolio.title")}
          titleIcon={ChartPie}
        >
          <p className="text-muted-foreground py-6 text-center text-sm leading-relaxed">
            {t("portfolio.empty")}
          </p>
        </SectionCard>
      )}
    </div>
  );
};

/**
 * Section 3 — P&L tỉnh: hợp đồng / DT / chi phí / lãi + thu tiền + chi phí thực tế.
 */
export const GovDxProvinceFinanceSection = ({ province }: { province: DxProvinceSummary }) => {
  const t = useTranslations("govDx.detail");
  const receivable = Math.max(0, province.revenue - province.collectedAmount);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <SectionCard
        className="lg:col-span-7"
        title={t("pnl.title")}
        titleIcon={ChartColumnIncreasing}
      >
        <GovDxFinanceSummary
          contractValue={province.contractValue}
          revenue={province.revenue}
          cost={province.actualCost}
        />
      </SectionCard>

      <SectionCard className="lg:col-span-5" title={t("cash.title")} titleIcon={Wallet}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Mini
            icon={Wallet}
            value={formatVndCurrency(province.collectedAmount)}
            label={t("cash.collected")}
          />
          <Mini icon={Target} value={formatVndCurrency(receivable)} label={t("cash.receivable")} />
          <Mini
            icon={Coins}
            value={formatVndCurrency(province.actualCost)}
            label={t("cash.cost")}
          />
          <Mini
            icon={Percent}
            value={`${formatDecimal(province.percentage)}%`}
            label={t("cash.share")}
          />
        </div>
      </SectionCard>
    </div>
  );
};
