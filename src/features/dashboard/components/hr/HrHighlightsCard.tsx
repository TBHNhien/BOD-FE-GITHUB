"use client";

import { GraduationCap, HeartPulse, Medal, Target, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { HrHighlights } from "../../types/hr.type";

const PILL_BASE = "rounded-lg px-3 py-1.5 text-sm font-bold tabular-nums";

const signedNumber = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatNumber(Math.abs(value))}`;

/** Các chỉ số nhân sự nổi bật — gộp từ tab Nhân sự trong Nhập số liệu (`hiresActual` giữ nguồn headcount hiện có). */
export const HrHighlightsCard = ({
  data,
  className,
}: {
  data: HrHighlights;
  className?: string;
}) => {
  const t = useTranslations("overview.hr.highlights");
  const tDelta = useTranslations("overview.hr.delta");

  const hasPlan = data.hiresPlan !== null && data.hiresPlan > 0;
  const planPercent = hasPlan ? Math.round((data.hiresActual / data.hiresPlan!) * 100) : null;
  const planDisplay = data.hiresPlan !== null ? formatNumber(data.hiresPlan) : "—";

  const hasTrainingDelta = data.trainingDeltaPercent !== null;
  const trainingGood = (data.trainingDeltaPercent ?? 0) >= 0;

  const hasEnpsDelta = data.enpsDeltaPoints !== null;
  const enpsGood = (data.enpsDeltaPoints ?? 0) >= 0;

  return (
    <SectionCard
      mock={data.dataStatus !== "actual"}
      titleIcon={Target}
      title={t("title")}
      className={className}
    >
      <ul className="divide-border divide-y">
        <li className="flex items-center gap-3 py-3 first:pt-0">
          <UserPlus className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("hiring", { actual: data.hiresActual, plan: planDisplay })}
          </span>
          <ProgressBar
            value={planPercent ?? 0}
            ariaLabel={t("hiring", { actual: data.hiresActual, plan: planDisplay })}
            className="w-28"
          />
          <span className="text-success w-12 text-right text-sm font-bold tabular-nums">
            {planPercent !== null ? `${planPercent}%` : "—"}
          </span>
        </li>
        <li className="flex items-center gap-3 py-3">
          <GraduationCap className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("training")}:{" "}
            <b className="text-success tabular-nums">
              {data.trainingHours !== null
                ? t("hours", { value: formatNumber(data.trainingHours) })
                : "—"}
            </b>
          </span>
          {hasTrainingDelta && (
            <span
              className={cn(
                PILL_BASE,
                trainingGood
                  ? "bg-success-soft text-success"
                  : "bg-destructive/10 text-destructive",
              )}
            >
              {formatSignedPercent(data.trainingDeltaPercent)}
            </span>
          )}
        </li>
        <li className="flex items-center gap-3 py-3">
          <Medal className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("mandatory")}:{" "}
            <b className="text-success tabular-nums">
              {data.mandatoryTrainingPercent !== null
                ? `${formatDecimal(data.mandatoryTrainingPercent)}%`
                : "—"}
            </b>
          </span>
        </li>
        <li className="flex items-center gap-3 py-3 last:pb-0">
          <HeartPulse className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("enps")}:{" "}
            <b className="text-success tabular-nums">
              {data.enps !== null ? formatNumber(data.enps) : "—"}
            </b>
          </span>
          {hasEnpsDelta && (
            <span
              className={cn(
                PILL_BASE,
                enpsGood ? "bg-success-soft text-success" : "bg-destructive/10 text-destructive",
              )}
            >
              {tDelta("points", { value: signedNumber(data.enpsDeltaPoints!) })}
            </span>
          )}
        </li>
      </ul>
    </SectionCard>
  );
};
