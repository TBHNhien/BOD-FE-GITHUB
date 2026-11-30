"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/shared/components";
import { downloadCsv } from "@/shared/utils/csv.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { GeneralMockData } from "../../types/general.type";

interface GeneralExportButtonProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  mock: GeneralMockData;
}

/** Xuất CSV ngay trên trình duyệt từ số liệu đang hiển thị (BE chưa có endpoint export). Mỗi dòng ghi rõ nguồn thật/mẫu. */
export const GeneralExportButton = ({ overview, portfolio, mock }: GeneralExportButtonProps) => {
  const tCommon = useTranslations("common");
  const t = useTranslations("overview.general.export");
  const tKpi = useTranslations("overview.general.kpi");
  const tSegment = useTranslations("overview.general.segments");
  const tLifecycle = useTranslations("overview.general.lifecycle");
  const tRegion = useTranslations("overview.general.regions");

  const handleExport = () => {
    const real = t("sourceReal");
    const sample = t("sourceMock");
    const arrTotal = portfolio.saasProducts.reduce((sum, item) => sum + item.arr, 0);

    downloadCsv(t("fileName"), [
      [t("colSection"), t("colMetric"), t("colValue"), t("colSource")],
      [t("sectionKpi"), tKpi("totalProjects"), portfolio.summary.totalProjectCount, real],
      [t("sectionKpi"), tKpi("inProgress"), overview.projectsKpi.activeCount, real],
      [t("sectionKpi"), tKpi("saasArr"), arrTotal, real],
      [t("sectionKpi"), tKpi("customers"), mock.customers.value, sample],
      [t("sectionKpi"), tKpi("retention"), mock.retentionPercent.value, sample],
      [t("sectionKpi"), tKpi("satisfaction"), mock.satisfactionScore.value, sample],
      ...portfolio.projects.map((project) => [
        t("sectionProjects"),
        project.name,
        project.contractRevenue,
        real,
      ]),
      ...portfolio.saasProducts.map((product) => [
        t("sectionSaas"),
        product.name,
        product.arr,
        real,
      ]),
      ...mock.segments.map((row) => [t("sectionSegments"), tSegment(row.code), row.count, sample]),
      ...mock.lifecycle.map((row) => [
        t("sectionLifecycle"),
        tLifecycle(row.code),
        row.count,
        sample,
      ]),
      ...mock.regions.map((row) => [t("sectionRegions"), tRegion(row.code), row.count, sample]),
    ]);
  };

  return (
    <AppButton variant="outline" leftIcon={<Download className="size-4" />} onClick={handleExport}>
      {tCommon("exportExcel")}
    </AppButton>
  );
};
