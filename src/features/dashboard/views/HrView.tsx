"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { HrFilterRow } from "../components/hr/HrFilterRow";
import { HrAlertsCard, HrInsightsCard } from "../components/hr/HrAlertsCard";
import { HrDonutCard } from "../components/hr/HrDonutCard";
import {
  HrKeyPeopleList,
  HrOpeningsList,
  HrProjectStaffingList,
} from "../components/hr/HrItemLists";
import { HrKpiStrip } from "../components/hr/HrKpiStrip";
import { HrOrgChartCard } from "../components/hr/HrOrgChartCard";
import { HR_SECTION_IDS, HrSectionTabs } from "../components/hr/HrSectionTabs";
import { HrSkillsCard } from "../components/hr/HrSkillsCard";
import { HrTurnoverCard } from "../components/hr/HrTurnoverCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { hrQueries } from "../queries/hr.queries";

export const HrView = () => {
  const t = useTranslations("overview.hr");
  const tDept = useTranslations("overview.hr.departments");
  const tActivity = useTranslations("overview.hr.activities");
  const tLevel = useTranslations("overview.hr.levels");
  const tTenure = useTranslations("overview.hr.tenures");
  const { filterParams } = useDashboardSearchParams();
  const query = useQuery(hrQueries.detail(filterParams));
  const data = query.data;

  return (
    <Page title={t("title")} subtitle={t("subtitle")}>
      <HrFilterRow data={data} />
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-7">
          <div id={HR_SECTION_IDS.overview} className="scroll-mt-24 space-y-5">
            <HrSectionTabs />
            <HrKpiStrip kpis={data!.kpis} />
          </div>

          <div
            id={HR_SECTION_IDS.orgChart}
            className="grid scroll-mt-24 grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <HrOrgChartCard departments={data!.departments} className="lg:col-span-8" />
            <HrDonutCard
              className="lg:col-span-4"
              sortDesc
              title={t("structure.title")}
              subtitle={t("structure.subtitle")}
              centerLabel={t("structure.center")}
              ariaLabel={t("structure.aria")}
              rows={data!.departments.map((row) => ({ ...row, label: tDept(row.code) }))}
            />
          </div>

          <div
            id={HR_SECTION_IDS.allocation}
            className="grid scroll-mt-24 grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <HrDonutCard
              className="lg:col-span-5"
              title={t("activities.title")}
              subtitle={t("activities.subtitle")}
              centerLabel={t("structure.center")}
              ariaLabel={t("activities.aria")}
              rows={data!.activities.map((row) => ({ ...row, label: tActivity(row.code) }))}
            />
            <HrProjectStaffingList items={data!.projectStaffing} className="lg:col-span-7" />
          </div>

          <div
            id={HR_SECTION_IDS.trend}
            className="grid scroll-mt-24 grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <HrTurnoverCard monthly={data!.monthly} className="lg:col-span-8" />
            <HrSkillsCard skills={data!.skills} className="lg:col-span-4" />
          </div>

          <div
            id={HR_SECTION_IDS.skills}
            className="grid scroll-mt-24 grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <HrDonutCard
              className="lg:col-span-7"
              title={t("levels.title")}
              subtitle={t("levels.subtitle")}
              centerLabel={t("structure.center")}
              ariaLabel={t("levels.aria")}
              rows={data!.levels.map((row) => ({ ...row, label: tLevel(row.code) }))}
            />
            <HrDonutCard
              className="lg:col-span-5"
              title={t("tenures.title")}
              subtitle={t("tenures.subtitle")}
              centerLabel={t("structure.center")}
              ariaLabel={t("tenures.aria")}
              rows={data!.tenures.map((row) => ({ ...row, label: tTenure(row.code) }))}
            />
          </div>

          <div
            id={HR_SECTION_IDS.hiring}
            className="grid scroll-mt-24 grid-cols-1 gap-5 lg:grid-cols-2"
          >
            <HrOpeningsList items={data!.openings} />
            <HrKeyPeopleList items={data!.keyPeople} />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <HrAlertsCard alerts={data!.alerts} className="lg:col-span-7" />
            <HrInsightsCard insights={data!.insights} className="lg:col-span-5" />
          </div>
        </div>
      )}
    </Page>
  );
};
