"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  FolderKanban,
  MapPin,
  PieChart,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DashboardPeriodFilter,
  useDashboardSearchParams,
  type DashboardUiPeriod,
} from "@/features/dashboard";
import { dxRevenueQueries, fromOverviewPeriod } from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  KpiTile,
  OverviewGroup,
  Page,
  PageLoading,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";

const PERIODS: readonly DashboardUiPeriod[] = ["month", "quarter", "year"];

interface GovDxDetailViewProps {
  provinceId: string;
}

export const GovDxDetailView = ({ provinceId }: GovDxDetailViewProps) => {
  const t = useTranslations("govDx");
  const router = useRouter();
  const { can } = usePermissions();
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({ allowedPeriods: PERIODS, defaultPeriod: "year" });
  const summaryQuery = useQuery({
    ...dxRevenueQueries.summary(
      fromOverviewPeriod({
        period: params.period,
        year: params.year,
        month: params.month,
        quarter: params.quarter,
      }),
    ),
    enabled: can("DigitalTransformationRevenue.Read"),
  });

  const provinces = summaryQuery.data?.provinces ?? [];
  const province = provinces.find((item) => String(item.provinceId) === provinceId);
  const orderedIds = provinces.map((item) => item.provinceId);
  const activeIndex = orderedIds.findIndex((id) => String(id) === provinceId);
  const options = provinces.map((item) => ({
    value: String(item.provinceId),
    label: item.provinceName,
  }));
  const projects = province?.projects ?? [];

  const goSibling = (offset: -1 | 1) => {
    const next = orderedIds[activeIndex + offset];
    if (next != null) router.push(PATHS.GOV_DX.DETAIL(next));
  };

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
      {summaryQuery.isLoading && <PageLoading variant="cards" />}
      {summaryQuery.isError && (
        <ErrorState error={summaryQuery.error} onRetry={() => void summaryQuery.refetch()} />
      )}
      {summaryQuery.isSuccess && !province && (
        <EmptyState title={t("notFoundTitle")} description={t("notFoundDescription")} />
      )}
      {summaryQuery.isSuccess && province && (
        <div className="space-y-6">
          <OverviewGroup title={t("sections.province")} icon={CircleDollarSign} tier="primary">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <KpiTile
                icon={<CircleDollarSign />}
                iconTone="success"
                label={t("kpi.periodRevenue")}
                value={formatVndCurrency(province.revenue)}
              />
              <KpiTile
                icon={<PieChart />}
                iconTone="info"
                label={t("kpi.share")}
                value={`${formatDecimal(province.percentage)}%`}
              />
              <KpiTile
                icon={<CircleDollarSign />}
                iconTone="primary"
                label={t("kpi.contractValue")}
                value={formatVndCurrency(province.contractValue)}
              />
              <KpiTile
                icon={<CircleDollarSign />}
                iconTone="warning"
                label={t("kpi.collected")}
                value={formatVndCurrency(province.collectedAmount)}
              />
            </div>
          </OverviewGroup>

          <OverviewGroup title={t("sections.projects")} icon={FolderKanban} tier="primary">
            {projects.length === 0 ? (
              <EmptyState
                title={t("emptyProjectsTitle")}
                description={t("emptyProjectsDescription")}
              />
            ) : (
              <section
                aria-label={t("aria.projects")}
                className="grid grid-cols-1 gap-4 lg:grid-cols-2"
              >
                {projects.map((project) => (
                  <Link
                    key={project.id}
                    href={PATHS.PROJECTS.DETAIL(project.id)}
                    className="border-border bg-card focus-visible:ring-ring block space-y-2 rounded-2xl border p-5 shadow-2xs focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <p className="text-muted-foreground font-mono text-xs font-semibold">
                      {project.code}
                    </p>
                    <h3 className="text-foreground text-base font-bold tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">
                      {formatVndCurrency(project.revenue)}
                    </p>
                    <p className="text-muted-foreground text-xs tabular-nums">
                      {t("projectMeta", { count: formatNumber(project.progressPercent ?? 0) })}
                    </p>
                  </Link>
                ))}
              </section>
            )}
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
