"use client";

import { Filter } from "lucide-react";
import { useTranslations } from "next-intl";
import { FilterPillSelect } from "@/shared/components";
import { useDashboardSearchParams } from "../../hooks/useDashboardSearchParams";
import { DashboardPeriodFilter } from "../DashboardPeriodFilter";
import { FilterIconButton, OverviewFilterBar } from "../OverviewFilterBar";

/**
 * Hàng lọc màn 1.6 theo ảnh 6-TQ: Kỳ báo cáo · Phạm vi · Nguồn · Mức độ rủi ro + nút phễu.
 * BE chưa có module rủi ro nên "Phạm vi / Nguồn / Mức độ rủi ro" chỉ có 1 lựa chọn mặc định;
 * nút phễu = đặt lại bộ lọc về kỳ hiện tại.
 */
export const RiskFilterRow = () => {
  const tf = useTranslations("overview.risk.filters");
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  return (
    <div className="mb-5">
      <OverviewFilterBar
        trailing={<FilterIconButton icon={Filter} label={tf("reset")} onClick={goToCurrent} />}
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
          label={tf("scope")}
          value="all"
          options={[{ value: "all", label: tf("scopeAll") }]}
        />
        <FilterPillSelect
          label={tf("source")}
          value="all"
          options={[{ value: "all", label: tf("all") }]}
        />
        <FilterPillSelect
          label={tf("level")}
          value="all"
          options={[{ value: "all", label: tf("all") }]}
        />
      </OverviewFilterBar>
    </div>
  );
};
