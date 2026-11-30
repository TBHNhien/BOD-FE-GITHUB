"use client";

import { Building2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FilterPillSelect } from "@/shared/components";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { DashboardPeriodFilter } from "./DashboardPeriodFilter";
import { OverviewFilterBar } from "./OverviewFilterBar";

interface OverviewFilterRowProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

/**
 * Hàng lọc chuẩn dưới tiêu đề các màn Tổng quan (ảnh sếp): pill "Kỳ báo cáo" + "Đơn vị" + nút làm mới.
 * Kỳ báo cáo lưu ở URL (nuqs) nên mọi màn dùng chung một trạng thái. BE chưa có tham số lọc đơn vị →
 * pill "Đơn vị" chỉ có 1 lựa chọn mặc định.
 */
export const OverviewFilterRow = ({ onRefresh, isRefreshing }: OverviewFilterRowProps) => {
  const t = useTranslations("overview.executive.filters");
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  return (
    <div className="mb-5">
      <OverviewFilterBar refresh={{ label: t("refresh"), onRefresh, isRefreshing }}>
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
          icon={Building2}
          label={t("unit")}
          value="all"
          options={[{ value: "all", label: t("unitAll") }]}
        />
      </OverviewFilterBar>
    </div>
  );
};
