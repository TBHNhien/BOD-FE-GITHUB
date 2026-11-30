"use client";

import { Clock, Coins, Gauge, TrendingDown, TriangleAlert, type LucideIcon } from "lucide-react";
import { SectionCard, StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { AlertItem, AlertKind, AlertLevel } from "../../types/executive.type";

const LEVEL_TONE: Record<AlertLevel, StatusTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

const KIND_ICON: Record<AlertKind, LucideIcon> = {
  cost: TriangleAlert,
  schedule: Clock,
  debt: Coins,
  churn: TrendingDown,
  utilization: Gauge,
};

const LEVEL_ICON_CLASS: Record<AlertLevel, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning-soft text-warning",
  low: "bg-muted text-muted-foreground",
};

interface ExecutiveAlertsCardProps {
  title: string;
  items: readonly AlertItem[];
  levelLabels: Record<AlertLevel, string>;
}

/** MOCK 1.1: cảnh báo điều hành, mỗi dòng có icon theo loại + nhãn mức độ (dòng ngăn hairline, không lồng card). */
export const ExecutiveAlertsCard = ({ title, items, levelLabels }: ExecutiveAlertsCardProps) => (
  <SectionCard mock titlePill="warning" title={`${title} (${items.length})`}>
    <ul className="divide-border/70 divide-y">
      {items.map((item) => {
        const Icon = KIND_ICON[item.kind ?? "cost"];
        return (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg",
                  LEVEL_ICON_CLASS[item.level],
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="text-foreground text-sm leading-snug">{item.title}</span>
            </span>
            <StatusBadge tone={LEVEL_TONE[item.level]} className="shrink-0">
              {levelLabels[item.level]}
            </StatusBadge>
          </li>
        );
      })}
    </ul>
  </SectionCard>
);
