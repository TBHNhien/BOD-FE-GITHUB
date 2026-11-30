"use client";

import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { StrategyPillar } from "../../types/strategy.type";

interface StrategyPillarsProps {
  pillars: StrategyPillar[];
  overallProgress: number;
}

export const StrategyPillars = ({ pillars, overallProgress }: StrategyPillarsProps) => {
  const t = useTranslations("overview.strategy");

  return (
    <SectionCard
      mock
      title={t("pillarsTitle")}
      subtitle={t("pillarsSubtitle")}
      headerRight={
        <span className="text-muted-foreground text-xs font-medium">
          {t("overallProgress")}:{" "}
          <span className="text-foreground text-sm font-bold tabular-nums">
            {formatNumber(overallProgress)}%
          </span>
        </span>
      }
    >
      <ul className="divide-border grid grid-cols-1 gap-y-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-y-0 lg:divide-x">
        {pillars.map((pillar) => (
          <li key={pillar.key} className="space-y-3 lg:px-5 lg:first:pl-0 lg:last:pr-0">
            <h3 className="text-foreground text-base font-bold tracking-tight">{pillar.name}</h3>
            <p className="text-muted-foreground min-h-10 text-xs leading-relaxed">
              {pillar.description}
            </p>
            <p className="text-foreground text-xl font-bold tracking-tight tabular-nums">
              {formatNumber(pillar.progress)}%
            </p>
            <ProgressBar value={pillar.progress} ariaLabel={pillar.name} />
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
