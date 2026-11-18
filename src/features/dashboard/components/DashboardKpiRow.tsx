"use client";

import { BrainCircuit, FolderKanban, Handshake, Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { formatNumber } from "@/shared/utils/format.utils";
import type { DashboardOverviewData } from "../types/dashboard.type";

interface DashboardKpiRowProps {
  kpis: DashboardOverviewData["kpis"];
}

export const DashboardKpiRow = ({ kpis }: DashboardKpiRowProps) => {
  const t = useTranslations("dashboard.kpi");

  const items = [
    {
      key: "projects",
      label: t("activeProjects"),
      icon: FolderKanban,
      iconTone: "bg-[#fff0ea] text-[#ec6f2d] dark:bg-orange-950/45 dark:text-[#ff9b73]",
      metric: kpis.activeProjects,
    },
    {
      key: "products",
      label: t("saasProducts"),
      icon: Package,
      iconTone: "bg-[#fff7df] text-[#ec6f2d] dark:bg-amber-950/45 dark:text-[#ff9b73]",
      metric: kpis.saasProducts,
    },
    {
      key: "agents",
      label: t("activeAgents"),
      icon: BrainCircuit,
      iconTone: "bg-[#f2efff] text-[#ec6f2d] dark:bg-violet-950/45 dark:text-[#ff9b73]",
      metric: kpis.activeAgents,
    },
    {
      key: "partners",
      label: t("ecosystemPartners"),
      icon: Handshake,
      iconTone: "bg-[#edf5ff] text-[#e9a727] dark:bg-blue-950/45 dark:text-[#ffd17e]",
      metric: kpis.ecosystemPartners,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.key}
            className="border-border bg-card hover:border-primary/30 flex items-center gap-3.5 rounded-2xl border px-5 py-4 shadow-2xs transition-colors duration-150"
          >
            <div
              className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${item.iconTone}`}
            >
              <Icon className="size-5.5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-muted-foreground text-xs leading-snug font-medium">
                  {item.label}
                </p>
                <span className="bg-success-soft text-accent-foreground shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums">
                  {item.metric.badge}
                </span>
              </div>
              <div className="text-foreground mt-1 text-2xl font-bold tracking-tight tabular-nums">
                {formatNumber(item.metric.value)}
              </div>
              <p className="text-muted-foreground mt-0.5 text-xs leading-snug">
                {item.metric.subtext}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
};
