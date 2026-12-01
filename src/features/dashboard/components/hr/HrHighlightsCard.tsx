"use client";

import { GraduationCap, HeartPulse, Medal, Target, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import { formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { HrHighlights } from "../../types/hr.type";

const PILL = "bg-success-soft text-success rounded-lg px-3 py-1.5 text-sm font-bold tabular-nums";

/** MOCK: các chỉ số nhân sự nổi bật (tuyển dụng theo kế hoạch, đào tạo, eNPS) — BE chưa có module nhân sự. */
export const HrHighlightsCard = ({
  data,
  className,
}: {
  data: HrHighlights;
  className?: string;
}) => {
  const t = useTranslations("overview.hr.highlights");
  const planPercent =
    data.hiresPlan > 0 ? Math.round((data.hiresActual / data.hiresPlan) * 100) : 0;

  return (
    <SectionCard mock titleIcon={Target} title={t("title")} className={className}>
      <ul className="divide-border divide-y">
        <li className="flex items-center gap-3 py-3 first:pt-0">
          <UserPlus className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("hiring", { actual: data.hiresActual, plan: data.hiresPlan })}
          </span>
          <ProgressBar
            value={planPercent}
            ariaLabel={t("hiring", { actual: data.hiresActual, plan: data.hiresPlan })}
            className="w-28"
          />
          <span className="text-success w-12 text-right text-sm font-bold tabular-nums">
            {planPercent}%
          </span>
        </li>
        <li className="flex items-center gap-3 py-3">
          <GraduationCap className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("training")}:{" "}
            <b className="text-success">
              {t("hours", { value: formatNumber(data.trainingHours) })}
            </b>
          </span>
          <span className={PILL}>{formatSignedPercent(data.trainingDeltaPercent)}</span>
        </li>
        <li className="flex items-center gap-3 py-3">
          <Medal className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("mandatory")}: <b className="text-success">{data.mandatoryTrainingPercent}%</b>
          </span>
        </li>
        <li className="flex items-center gap-3 py-3 last:pb-0">
          <HeartPulse className="text-success size-6 shrink-0" />
          <span className="text-foreground min-w-0 flex-1 text-sm">
            {t("enps")}: <b className="text-success">{data.enps}</b>
          </span>
          <span className={PILL}>{t("points", { value: data.enpsDeltaPoints })}</span>
        </li>
      </ul>
    </SectionCard>
  );
};
