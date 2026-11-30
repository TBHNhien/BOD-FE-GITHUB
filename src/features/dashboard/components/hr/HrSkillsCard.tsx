"use client";

import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import type { HrDashboardData } from "../../types/hr.type";

interface HrSkillsCardProps {
  skills: HrDashboardData["skills"];
  className?: string;
}

export const HrSkillsCard = ({ skills, className }: HrSkillsCardProps) => {
  const t = useTranslations("overview.hr.skills");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <ul className="divide-border/70 divide-y">
        {skills.map((skill) => (
          <li key={skill.code} className="space-y-1.5 py-3 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-foreground">{t(skill.code)}</span>
              <span className="text-foreground font-semibold tabular-nums">{skill.percent}%</span>
            </div>
            <ProgressBar value={skill.percent} ariaLabel={`${t("aria")}: ${t(skill.code)}`} />
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
