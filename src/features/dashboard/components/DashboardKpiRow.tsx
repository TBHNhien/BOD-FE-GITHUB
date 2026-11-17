"use client";

import { Bot, FolderKanban, Handshake, Package } from "lucide-react";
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
      metric: kpis.activeProjects,
    },
    {
      key: "products",
      label: t("saasProducts"),
      icon: Package,
      metric: kpis.saasProducts,
    },
    {
      key: "agents",
      label: t("activeAgents"),
      icon: Bot,
      metric: kpis.activeAgents,
    },
    {
      key: "partners",
      label: t("ecosystemPartners"),
      icon: Handshake,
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
            className="border-border bg-card hover:border-primary/30 flex items-start gap-3.5 rounded-2xl border px-5 py-4 shadow-2xs transition-colors duration-150"
          >
            <div className="bg-brand-soft text-primary mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full">
              <Icon className="size-4.5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-muted-foreground text-xs leading-snug font-medium">
                  {item.label}
                </p>
                <span className="text-success shrink-0 text-xs font-semibold tabular-nums">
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
