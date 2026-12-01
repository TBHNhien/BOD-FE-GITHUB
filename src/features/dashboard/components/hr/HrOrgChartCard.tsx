"use client";

import {
  ChevronDown,
  Landmark,
  Network,
  PackageOpen,
  UserCog,
  UserRound,
  ReceiptText,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData, HrDeptCode } from "../../types/hr.type";

const DEPT_ICONS: Record<HrDeptCode, LucideIcon> = {
  KD: Landmark,
  SP: PackageOpen,
  CN: Users,
  TK: Network,
  VH: Workflow,
  TC: ReceiptText,
};

interface HrOrgChartCardProps {
  departments: HrDashboardData["departments"];
  className?: string;
}

/** Mũi tên nối xuống: thân hairline + chevron. */
const DownLink = ({ stem = "h-3" }: { stem?: string }) => (
  <span className="flex flex-col items-center" aria-hidden>
    <span className={cn("bg-success/60 w-px", stem)} />
    <ChevronDown className="text-success -mt-1 size-3.5" />
  </span>
);

/** Org chart thuần CSS: BOD → CEO → 6 phòng. Ô phòng ban nền muted, không viền (không lồng card). */
export const HrOrgChartCard = ({ departments, className }: HrOrgChartCardProps) => {
  const t = useTranslations("overview.hr");
  const tDept = useTranslations("overview.hr.departments");

  return (
    <SectionCard
      mock
      titleIcon={Network}
      title={t("orgChart.title")}
      subtitle={t("orgChart.subtitle")}
      className={className}
    >
      <div className="overflow-x-auto pb-1">
        <div className="mx-auto flex min-w-150 flex-col items-center">
          <span className="border-warning/60 bg-warning-soft text-foreground inline-flex items-center gap-2 rounded-xl border px-6 py-1.5 text-sm font-bold">
            <UserCog aria-hidden className="text-success size-4" />
            {t("orgChart.bod")}
          </span>
          <DownLink />
          <span className="border-success/50 bg-success-soft text-foreground inline-flex items-center gap-2 rounded-xl border px-6 py-1.5 text-sm leading-tight font-semibold">
            <UserRound aria-hidden className="text-success size-4" />
            <span className="text-center">
              {t("orgChart.ceo")}
              <span className="text-muted-foreground block text-xs font-medium">(1)</span>
            </span>
          </span>
          <span className="bg-success/60 h-3 w-px" aria-hidden />

          <div className="w-full">
            <div className="border-success/60 mx-[8.33%] border-t" aria-hidden />
            <div className="grid grid-cols-6 gap-3">
              {departments.map((dept) => {
                const Icon = DEPT_ICONS[dept.code];
                return (
                  <div key={dept.code} className="flex flex-col items-center">
                    <DownLink stem="h-2" />
                    <div className="bg-muted/50 flex w-full flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2.5 text-center">
                      <Icon className="text-success size-5" />
                      <span className="text-muted-foreground text-xs leading-snug font-semibold">
                        {tDept(dept.code)}
                      </span>
                      <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                        {formatNumber(dept.headcount)}
                      </span>
                      <span
                        className={cn(
                          "text-xs font-semibold tabular-nums",
                          dept.delta > 0 ? "text-success" : "text-muted-foreground",
                        )}
                      >
                        {dept.delta > 0 ? `▲ +${formatNumber(dept.delta)}` : "–"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
