"use client";

import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import type { HrDashboardData } from "../../types/hr.type";

interface HrSkillsCardProps {
  skills: HrDashboardData["skills"];
  className?: string;
}

/** Mỗi dòng: nhãn — thanh — %, cùng một hàng như thiết kế. */
export const HrSkillsCard = ({ skills, className }: HrSkillsCardProps) => {
  const t = useTranslations("overview.hr.skills");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <ul className="space-y-4">
        {skills.map((skill) => (
          <li key={skill.code} className="flex items-center gap-3 text-sm">
            <span className="text-foreground w-36 shrink-0 leading-snug">{t(skill.code)}</span>
            <ProgressBar value={skill.percent} ariaLabel={`${t("aria")}: ${t(skill.code)}`} />
            <span className="text-foreground w-10 shrink-0 text-right font-semibold tabular-nums">
              {skill.percent}%
            </span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
