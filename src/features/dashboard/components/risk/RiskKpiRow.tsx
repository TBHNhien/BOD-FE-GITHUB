"use client";

import type { ReactNode } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CalendarClock,
  FileCheck2,
  ShieldAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { cn } from "@/shared/utils/cn";
import type { RiskOverviewData } from "../../types/risk.type";

interface RiskKpiRowProps {
  kpis: RiskOverviewData["kpis"];
}

type KpiTone = "danger" | "warning" | "success";

const TONE_VALUE: Record<KpiTone, string> = {
  danger: "text-destructive",
  warning: "text-warning",
  success: "text-success",
};

const TONE_ICON: Record<KpiTone, string> = {
  danger: "bg-destructive/10 text-destructive",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success",
};

const signed = (value: number, formatted: string) => `${value >= 0 ? "+" : "−"}${formatted}`;

/** Icon vòng tiến độ (theo ảnh 6-TQ): vòng xanh đậm vẽ đúng theo % đúng hạn, nền vòng mờ. Thuần trang trí. */
const ProgressRingIcon = ({ percent }: { percent: number }) => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-6 -rotate-90">
    <circle
      cx="12"
      cy="12"
      r="8.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      opacity="0.22"
    />
    <circle
      cx="12"
      cy="12"
      r="8.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      pathLength={100}
      strokeDasharray={`${Math.max(0, Math.min(100, percent))} 100`}
    />
  </svg>
);

interface RiskKpiTileProps {
  tone: KpiTone;
  icon: ReactNode;
  label: string;
  value: string;
  delta: string;
  deltaValue: number;
  /** true = tăng là xấu (rủi ro, quá hạn…). */
  invertDelta?: boolean;
}

/** Ô KPI của màn 1.6: icon + nhãn ở trên, số lớn tô màu theo mức. Mock → viền đứt vàng (Mock Data Marking Rule). */
const RiskKpiTile = ({
  tone,
  icon,
  label,
  value,
  delta,
  deltaValue,
  invertDelta = false,
}: RiskKpiTileProps) => {
  const isGood = invertDelta ? deltaValue <= 0 : deltaValue >= 0;
  const TrendIcon = deltaValue >= 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      data-mock
      className={cn(
        "border-warning/60 bg-warning-soft/25 rounded-2xl border border-dashed px-4 py-4 shadow-2xs",
      )}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full",
            TONE_ICON[tone],
          )}
        >
          {icon}
        </span>
        <p className="text-foreground min-w-0 text-xs leading-snug font-semibold">{label}</p>
      </div>
      <p
        className={cn("mt-2 text-3xl font-bold tracking-[-0.025em] tabular-nums", TONE_VALUE[tone])}
      >
        {value}
      </p>
      <p
        className={cn(
          "mt-1 inline-flex items-center gap-1 text-xs font-semibold tabular-nums",
          isGood ? "text-success" : "text-destructive",
        )}
      >
        <TrendIcon className="size-3.5 shrink-0" />
        {delta}
      </p>
    </article>
  );
};

/** 5 ô KPI trên 1 hàng (theo ảnh 6-TQ). Toàn bộ là dữ liệu mẫu — BE chưa có risk register. */
export const RiskKpiRow = ({ kpis }: RiskKpiRowProps) => {
  const t = useTranslations("overview.risk");

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <RiskKpiTile
        tone="danger"
        icon={<ShieldAlert className="size-5" />}
        label={t("kpi.critical")}
        value={formatNumber(kpis.critical.value)}
        delta={t("kpi.vsPreviousCount", {
          value: signed(kpis.critical.delta, formatNumber(Math.abs(kpis.critical.delta))),
        })}
        deltaValue={kpis.critical.delta}
        invertDelta
      />
      <RiskKpiTile
        tone="warning"
        icon={<AlertTriangle className="size-5" />}
        label={t("kpi.newRisks")}
        value={formatNumber(kpis.newRisks.value)}
        delta={t("kpi.vsPreviousPercent", {
          value: signed(kpis.newRisks.delta, formatNumber(Math.abs(kpis.newRisks.delta))),
        })}
        deltaValue={kpis.newRisks.delta}
        invertDelta
      />
      <RiskKpiTile
        tone="danger"
        icon={<CalendarClock className="size-5" />}
        label={t("kpi.overdue")}
        value={formatNumber(kpis.overdue.value)}
        delta={t("kpi.vsPreviousCount", {
          value: signed(kpis.overdue.delta, formatNumber(Math.abs(kpis.overdue.delta))),
        })}
        deltaValue={kpis.overdue.delta}
        invertDelta
      />
      <RiskKpiTile
        tone="success"
        icon={<FileCheck2 className="size-5" />}
        label={t("kpi.needDecision")}
        value={formatNumber(kpis.needDecision.value)}
        delta={t("kpi.vsPreviousCountShort", {
          value: signed(kpis.needDecision.delta, formatNumber(Math.abs(kpis.needDecision.delta))),
        })}
        deltaValue={kpis.needDecision.delta}
      />
      <RiskKpiTile
        tone="success"
        icon={<ProgressRingIcon percent={kpis.onTimeRate.value} />}
        label={t("kpi.onTimeRate")}
        value={`${formatDecimal(kpis.onTimeRate.value)}%`}
        delta={t("kpi.vsPreviousPoints", {
          value: signed(kpis.onTimeRate.delta, formatDecimal(Math.abs(kpis.onTimeRate.delta))),
        })}
        deltaValue={kpis.onTimeRate.delta}
      />
    </div>
  );
};
