"use client";

import { Bot, FolderKanban, Handshake, Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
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
          <div
            key={item.key}
            className="border-border bg-card flex items-start gap-3.5 rounded-2xl border p-5 shadow-2xs transition-shadow hover:shadow-sm"
          >
            <div className="bg-brand-soft text-brand flex size-12 shrink-0 items-center justify-center rounded-xl">
              <Icon className="size-5.5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-muted-foreground truncate text-xs font-medium">{item.label}</p>
                <StatusBadge tone="success" className="px-2 py-0 text-[11px]">
                  {item.metric.badge}
                </StatusBadge>
              </div>
              <div className="text-foreground mt-1 text-3xl font-extrabold tracking-tight">
                {formatNumber(item.metric.value)}
              </div>
              <p className="text-muted-foreground mt-1 truncate text-xs">{item.metric.subtext}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
