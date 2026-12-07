"use client";

import { useRouter } from "next/navigation";
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  MapPin,
  PieChart,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DashboardPeriodFilter,
  useDashboardSearchParams,
  type DashboardUiPeriod,
} from "@/features/dashboard";
import {
  AppButton,
  EmptyState,
  FilterPillSelect,
  KpiTile,
  OverviewGroup,
  Page,
  SectionCard,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import { GovDxCompareBars } from "../components/GovDxCompareBars";
import { GOV_DX_PROVINCES } from "../gov-dx.mock";
import {
  buildGovDxSnapshot,
  findGovDxProvince,
  govDxPeriodRange,
  monthsInRange,
  periodMonthSlots,
} from "../utils/gov-dx-period";

const PERIODS: readonly DashboardUiPeriod[] = ["month", "quarter", "year"];

const monthIndex = (periodStart: string): number => Number(periodStart.slice(5, 7));

interface GovDxDetailViewProps {
  provinceId: string;
}

export const GovDxDetailView = ({ provinceId }: GovDxDetailViewProps) => {
  const t = useTranslations("govDx");
  const router = useRouter();
  const province = findGovDxProvince(provinceId);
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({ allowedPeriods: PERIODS, defaultPeriod: "year" });
  const snapshot = buildGovDxSnapshot(params);
  const range = govDxPeriodRange(params);

  const orderedIds = [
    ...snapshot.provinces.map((item) => item.provinceId),
    ...GOV_DX_PROVINCES.map((item) => item.provinceId).filter(
      (id) => !snapshot.provinces.some((item) => item.provinceId === id),
    ),
  ];
  const activeIndex = orderedIds.findIndex((id) => String(id) === provinceId);
  const options = GOV_DX_PROVINCES.map((item) => ({
    value: String(item.provinceId),
    label: item.provinceName,
  }));

  const goSibling = (offset: -1 | 1) => {
    const next = orderedIds[activeIndex + offset];
    if (next != null) router.push(PATHS.GOV_DX.DETAIL(next));
  };

  const summary = snapshot.provinces.find((item) => String(item.provinceId) === provinceId);
  const entered = province ? monthsInRange(province.months, range) : [];
  const slots = periodMonthSlots(range);
  const revenueByStart = new Map(entered.map((month) => [month.periodStart, month.revenue]));
  const monthAmounts = slots.map((slot) => revenueByStart.get(slot) ?? 0);
  const maxMonthAmount = Math.max(1, ...monthAmounts);

  return (
    <Page
      title={t("detailTitle")}
      titleIcon={MapPin}
      breadcrumb={[
        { label: t("backToOverview"), href: PATHS.GOV_DX.ROOT },
        { label: province?.provinceName ?? provinceId },
      ]}
      actions={
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <div className="flex max-w-full flex-wrap items-center gap-1.5">
            <FilterPillSelect
              icon={MapPin}
              label={t("pickProvince")}
              value={province ? String(province.provinceId) : ""}
              options={options}
              onChange={(nextId) => {
                if (nextId && nextId !== provinceId) router.push(PATHS.GOV_DX.DETAIL(nextId));
              }}
            />
            <div className="inline-flex items-center gap-1.5">
              <AppButton
                variant="outline"
                size="icon"
                aria-label={t("prev")}
                disabled={activeIndex <= 0}
                onClick={() => goSibling(-1)}
              >
                <ChevronLeft className="size-4" />
              </AppButton>
              <AppButton
                variant="outline"
                size="icon"
                aria-label={t("next")}
                disabled={activeIndex < 0 || activeIndex >= orderedIds.length - 1}
                onClick={() => goSibling(1)}
              >
                <ChevronRight className="size-4" />
              </AppButton>
            </div>
          </div>
          <DashboardPeriodFilter
            variant="pill"
            hideLabel
            modes={PERIODS}
            params={params}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectMonth={(year, month) => void setParams({ year, month })}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
        </div>
      }
    >
      {!province ? (
        <EmptyState title={t("notFoundTitle")} description={t("notFoundDescription")} />
      ) : (
        <div className="space-y-6">
          <OverviewGroup title={t("sections.province")} icon={CircleDollarSign} tier="primary">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <KpiTile
                mock
                icon={<CircleDollarSign />}
                iconTone="success"
                label={t("kpi.periodRevenue")}
                value={formatVndCurrency(summary?.revenue ?? 0)}
              />
              <KpiTile
                mock
                icon={<PieChart />}
                iconTone="info"
                label={t("kpi.share")}
                value={`${formatDecimal(summary?.percentage ?? 0)}%`}
              />
            </div>
          </OverviewGroup>

          <OverviewGroup title={t("sections.months")} icon={BarChart3} tier="primary">
            <SectionCard mock title={t("charts.monthlyTitle")} titleIcon={BarChart3}>
              <GovDxCompareBars
                ariaLabel={t("aria.monthly")}
                items={slots.map((slot, index) => ({
                  key: slot,
                  label: t("monthLabel", {
                    month: monthIndex(slot),
                    year: slot.slice(0, 4),
                  }),
                  value: formatVndCurrency(monthAmounts[index] ?? 0),
                  ratio: ((monthAmounts[index] ?? 0) / maxMonthAmount) * 100,
                }))}
              />
              <div className="mt-2 overflow-x-auto">
                <p className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center gap-1.5 text-xs whitespace-nowrap">
                  <span aria-hidden className="bg-chart-1 size-2.5 shrink-0 rounded-xs" />
                  <span className="text-foreground">{t("charts.monthlySeries")}</span>
                </p>
              </div>
            </SectionCard>

            {entered.length === 0 ? (
              <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
            ) : (
              <section
                aria-label={t("aria.months")}
                className="grid grid-cols-1 gap-4 lg:grid-cols-2"
              >
                {entered.map((month) => (
                  <article
                    key={month.periodStart}
                    data-mock=""
                    className="border-warning/90 bg-warning-soft/25 space-y-2 rounded-2xl border border-dashed p-5 shadow-2xs"
                  >
                    <h3 className="text-foreground text-base font-bold tracking-tight">
                      {t("monthLabel", {
                        month: monthIndex(month.periodStart),
                        year: month.periodStart.slice(0, 4),
                      })}
                    </h3>
                    <p className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">
                      {formatVndCurrency(month.revenue)}
                    </p>
                  </article>
                ))}
              </section>
            )}
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
