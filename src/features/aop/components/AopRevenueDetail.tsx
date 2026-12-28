"use client";

import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { StructureDonutCard } from "@/features/dashboard";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { toTitleCase } from "@/shared/utils/label.utils";
import type { AopReportResponse } from "../types/aop-api.type";

const REVENUE_LABEL_KEYS = {
  project: "project",
  saas: "mebios",
  digital_transformation: "dx",
} as const;

export const AopRevenueDetail = ({ report }: { report: AopReportResponse }) => {
  const t = useTranslations("aop");
  return (
    <StructureDonutCard
      title={
        report.month === null
          ? t("revenueDetail")
          : `${t("revenueDetail")} · ${t("monthTitle", { month: report.month })}`
      }
      titleIcon={TrendingUp}
      centerLabel={toTitleCase(t("revenue"))}
      legendLayout="below-split"
      colors={CHART_PALETTE}
      items={report.revenueStructure.map((item) => ({
        key: item.sourceCode,
        label: toTitleCase(t(`revenueAreas.${REVENUE_LABEL_KEYS[item.sourceCode]}`)),
        valueBillion: Number(item.amountVnd ?? 0) / 1e9,
        percent: item.percentage,
      }))}
    />
  );
};
