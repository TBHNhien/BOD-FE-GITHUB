"use client";

import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData } from "../../types/hr.type";

interface HrOrgChartCardProps {
  departments: HrDashboardData["departments"];
  className?: string;
}

/** Org chart thuần CSS: BOD → CEO → 6 phòng. Đường nối là hairline `bg-border`. */
export const HrOrgChartCard = ({ departments, className }: HrOrgChartCardProps) => {
  const t = useTranslations("overview.hr");

  return (
    <SectionCard
      mock
      title={t("orgChart.title")}
      subtitle={t("orgChart.subtitle")}
      className={className}
    >
      <div className="overflow-x-auto pb-1">
        <div className="mx-auto flex min-w-[600px] flex-col items-center">
          <span className="bg-primary text-primary-foreground rounded-full px-5 py-1.5 text-sm font-bold">
            {t("orgChart.bod")}
          </span>
          <span className="bg-border h-4 w-px" />
          <span className="border-primary/40 bg-brand-soft text-foreground rounded-full border px-5 py-1.5 text-sm font-semibold">
            {t("orgChart.ceo")} (1)
          </span>
          <span className="bg-border h-4 w-px" />

          <div className="w-full">
            <div className="border-border mx-[8.33%] border-t" />
            <div className="grid grid-cols-6 gap-3">
              {departments.map((dept) => (
                <div key={dept.code} className="flex flex-col items-center">
                  <span className="bg-border h-4 w-px" />
                  <div className="border-border flex w-full flex-col items-center gap-0.5 rounded-xl border px-2 py-2.5 text-center">
                    <span className="text-muted-foreground text-xs font-semibold">{dept.code}</span>
                    <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                      {formatNumber(dept.headcount)}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-semibold tabular-nums",
                        dept.delta > 0 ? "text-success" : "text-muted-foreground",
                      )}
                    >
                      {dept.delta > 0 ? `+${formatNumber(dept.delta)}` : "–"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
