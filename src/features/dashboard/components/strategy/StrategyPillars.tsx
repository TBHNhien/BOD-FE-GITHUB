"use client";

import type { ComponentType } from "react";
import { Handshake, Layers, Package, TrendingUp, Cpu, type LucideProps } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, TitlePill } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import type { StrategyPillar } from "../../types/strategy.type";

const PILLAR_ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  "project-base": Layers,
  saas: Package,
  mebios: Cpu,
  commercial: TrendingUp,
  ecosystem: Handshake,
};

/** Icon trụ cột xen kẽ xanh / cam như ảnh 2-TQ. */
const PILLAR_ICON_TONE: Record<string, string> = {
  "project-base": "bg-brand-soft text-primary",
  saas: "bg-warning-soft text-warning",
  mebios: "bg-brand-soft text-primary",
  commercial: "bg-warning-soft text-warning",
  ecosystem: "bg-brand-soft text-primary",
};

interface StrategyPillarsProps {
  pillars: StrategyPillar[];
  overallProgress: number;
}

/** 5 trụ cột: wrapper không viền, mỗi trụ là item card (mock → viền đứt vàng). */
export const StrategyPillars = ({ pillars, overallProgress }: StrategyPillarsProps) => {
  const t = useTranslations("overview.strategy");

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TitlePill>{t("pillarsTitle")}</TitlePill>
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground text-xs font-medium">{t("overallProgress")}:</span>
          <ProgressBar
            value={overallProgress}
            ariaLabel={t("overallProgress")}
            className="h-2 w-28"
          />
          <span className="text-foreground text-sm font-bold tabular-nums">
            {formatNumber(overallProgress)}%
          </span>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {pillars.map((pillar) => {
          const Icon = PILLAR_ICON_MAP[pillar.key] ?? Layers;
          return (
            <li
              key={pillar.key}
              data-mock
              className="border-warning/60 bg-warning-soft/25 flex flex-col items-center rounded-2xl border border-dashed p-5 text-center shadow-2xs"
            >
              <span
                className={cn(
                  "flex size-11 items-center justify-center rounded-full",
                  PILLAR_ICON_TONE[pillar.key] ?? "bg-brand-soft text-primary",
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="text-foreground mt-3 text-base font-bold tracking-tight">
                {pillar.name}
              </h3>
              <p className="text-muted-foreground mt-1 min-h-12 text-xs leading-relaxed">
                {pillar.description}
              </p>
              <p className="text-foreground mt-3 text-xl font-bold tracking-tight tabular-nums">
                {formatNumber(pillar.progress)}%
              </p>
              <ProgressBar value={pillar.progress} ariaLabel={pillar.name} className="mt-2" />
            </li>
          );
        })}
      </ul>
    </section>
  );
};
