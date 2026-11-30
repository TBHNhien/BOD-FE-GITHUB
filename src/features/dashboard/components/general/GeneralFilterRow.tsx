"use client";

import { Filter } from "lucide-react";
import { useTranslations } from "next-intl";
import { FilterPillSelect } from "@/shared/components";
import { useDashboardSearchParams } from "../../hooks/useDashboardSearchParams";
import { shiftQuarter } from "../../utils/dashboard-period.utils";
import { DashboardPeriodFilter } from "../DashboardPeriodFilter";
import { FilterIconButton, OverviewFilterBar } from "../OverviewFilterBar";

/**
 * Hàng lọc màn 1.5 theo ảnh 5-TQ: Kỳ báo cáo · So sánh · Nguồn · Phân khúc KH + nút phễu xanh.
 * "So sánh" là kỳ liền trước của kỳ đang chọn (đúng kỳ BE dùng để tính mức tăng). BE chưa có tham số lọc
 * nguồn / phân khúc khách hàng nên hai pill đó chỉ có 1 lựa chọn mặc định; nút phễu = đặt lại về kỳ hiện tại.
 */
export const GeneralFilterRow = () => {
  const tf = useTranslations("overview.general.filters");
  const tPeriod = useTranslations("dashboard");
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const previous =
    params.period === "quarter"
      ? shiftQuarter({ year: params.year, quarter: params.quarter }, -1)
      : { year: params.year - 1, quarter: 4 };
  const compareLabel =
    params.period === "quarter"
      ? tPeriod("quarterLabel", { quarter: previous.quarter, year: previous.year })
      : tPeriod("yearLabel", { year: previous.year });

  return (
    <div className="mb-5">
      <OverviewFilterBar
        trailing={
          <FilterIconButton solid icon={Filter} label={tf("reset")} onClick={goToCurrent} />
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
          options={[{ value: "previous", label: compareLabel }]}
        />
        <FilterPillSelect
          label={tf("source")}
          value="all"
          options={[{ value: "all", label: tf("all") }]}
        />
        <FilterPillSelect
          label={tf("segment")}
          value="all"
          options={[{ value: "all", label: tf("all") }]}
        />
      </OverviewFilterBar>
    </div>
  );
};
