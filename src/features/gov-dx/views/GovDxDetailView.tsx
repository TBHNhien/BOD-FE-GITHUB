"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Building2, ChevronLeft, ChevronRight, Coins, FolderKanban, MapPin } from "lucide-react";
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
  OverviewGroup,
  Page,
  PageLoading,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  GovDxPartnerSection,
  GovDxProvince360Section,
  GovDxProvinceFinanceSection,
} from "../components/GovDxDetailSections";
import { GovDxProjectCard } from "../components/GovDxProjectCard";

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

  const summary = summaryQuery.data;
  const provinces = summary?.provinces ?? [];
  const province = provinces.find((item) => String(item.provinceId) === provinceId);
  const firstProvinceId = provinces[0]?.provinceId;
  const needsFirstProvince = summaryQuery.isSuccess && firstProvinceId != null && province == null;
  const orderedIds = provinces.map((item) => item.provinceId);
  const activeIndex = orderedIds.findIndex((id) => String(id) === provinceId);
  const options = provinces.map((item) => ({
    value: String(item.provinceId),
    label: item.provinceName,
  }));
  const projects = province?.projects ?? [];

  useEffect(() => {
    if (!needsFirstProvince || firstProvinceId == null) return;
    router.replace(PATHS.GOV_DX.DETAIL(firstProvinceId));
  }, [needsFirstProvince, firstProvinceId, router]);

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
      {(summaryQuery.isLoading || needsFirstProvince) && <PageLoading variant="cards" />}
      {summaryQuery.isError && (
        <ErrorState error={summaryQuery.error} onRetry={() => void summaryQuery.refetch()} />
      )}
      {summaryQuery.isSuccess && !needsFirstProvince && !province && (
        <EmptyState title={t("notFoundTitle")} description={t("notFoundDescription")} />
      )}
      {summaryQuery.isSuccess && province && summary && (
        <div className="space-y-7">
          <OverviewGroup title={t("sections.province360")} icon={MapPin} tier="primary">
            <GovDxProvince360Section province={province} summary={summary} />
          </OverviewGroup>

          <OverviewGroup title={t("sections.partner360")} icon={Building2} tier="primary">
            <GovDxPartnerSection province={province} />
          </OverviewGroup>

          <OverviewGroup title={t("sections.pnl")} icon={Coins} tier="primary">
            <GovDxProvinceFinanceSection province={province} />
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
                  <GovDxProjectCard key={project.id} project={project} />
                ))}
              </section>
            )}
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
