"use client";

import { Building2, Download, Filter } from "lucide-react";
import { useTranslations } from "next-intl";
import { FilterPillSelect } from "@/shared/components";
import { downloadCsv } from "@/shared/utils/csv.utils";
import { useDashboardSearchParams } from "../../hooks/useDashboardSearchParams";
import type { HrDashboardData } from "../../types/hr.type";
import { DashboardPeriodFilter } from "../DashboardPeriodFilter";
import { FilterIconButton, OverviewFilterBar } from "../OverviewFilterBar";

interface HrFilterRowProps {
  /** Dữ liệu đang hiển thị — dùng cho nút tải; chưa có (đang tải) thì nút tải bị khoá. */
  data?: HrDashboardData;
}

/**
 * Hàng lọc màn 1.4 theo ảnh 4-TQ: Kỳ báo cáo · So sánh · Phòng ban · Đơn vị + nút lọc + nút tải.
 * BE chưa có module nhân sự nên "So sánh / Phòng ban / Đơn vị" chỉ có 1 lựa chọn mặc định.
 * Nút phễu = đặt lại bộ lọc về kỳ hiện tại; nút tải = xuất CSV từ số liệu đang hiển thị (toàn bộ là dữ liệu mẫu).
 */
export const HrFilterRow = ({ data }: HrFilterRowProps) => {
  const t = useTranslations("overview.hr");
  const tf = useTranslations("overview.hr.filters");
  const te = useTranslations("overview.hr.export");
  const tDept = useTranslations("overview.hr.departments");
  const tActivity = useTranslations("overview.hr.activities");
  const tLevel = useTranslations("overview.hr.levels");
  const tTenure = useTranslations("overview.hr.tenures");
  const tSkill = useTranslations("overview.hr.skills");
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const handleExport = () => {
    if (!data) return;
    const sample = te("sourceMock");
    downloadCsv(te("fileName"), [
      [te("colSection"), te("colMetric"), te("colValue"), te("colSource")],
      ...data.kpis.map((k) => [te("sectionKpi"), t(`kpi.${k.key}`), k.value, sample]),
      ...data.departments.map((d) => [
        te("sectionDepartments"),
        tDept(d.code),
        d.headcount,
        sample,
      ]),
      ...data.activities.map((a) => [
        te("sectionActivities"),
        tActivity(a.code),
        a.headcount,
        sample,
      ]),
      ...data.levels.map((l) => [te("sectionLevels"), tLevel(l.code), l.headcount, sample]),
      ...data.tenures.map((r) => [te("sectionTenures"), tTenure(r.code), r.headcount, sample]),
      ...data.skills.map((s) => [te("sectionSkills"), tSkill(s.code), s.percent, sample]),
      ...data.projectStaffing.map((p) => [te("sectionProjects"), p.name, p.headcount, sample]),
    ]);
  };

  return (
    <div className="mb-5">
      <OverviewFilterBar
        trailing={
          <>
            <FilterIconButton icon={Filter} label={tf("reset")} onClick={goToCurrent} />
            <FilterIconButton
              icon={Download}
              label={tf("download")}
              onClick={handleExport}
              disabled={!data}
            />
          </>
        }
      >
        <DashboardPeriodFilter
          variant="pill"
          params={params}
          canStepNext={canStepNext}
          onPeriodChange={setPeriod}
          onStep={stepPeriod}
          onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
          onSelectYear={(year) => void setParams({ year })}
          onGoCurrent={goToCurrent}
        />
        <FilterPillSelect
          label={tf("compare")}
          value="previous"
          options={[{ value: "previous", label: tf("comparePrevious") }]}
        />
        <FilterPillSelect
          label={tf("department")}
          value="all"
          options={[{ value: "all", label: tf("all") }]}
        />
        <FilterPillSelect
          icon={Building2}
          label={tf("unit")}
          value="all"
          options={[{ value: "all", label: tf("unitAll") }]}
        />
      </OverviewFilterBar>
    </div>
  );
};
