"use client";

import { TriangleAlert } from "lucide-react";
import { SectionCard, StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { AlertItem, AlertLevel } from "../../types/executive.type";

const LEVEL_TONE: Record<AlertLevel, StatusTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

const LEVEL_ICON_CLASS: Record<AlertLevel, string> = {
  high: "text-destructive",
  medium: "text-warning",
  low: "text-warning",
};

interface FinanceAlertsCardProps {
  title: string;
  items: readonly AlertItem[];
  levelLabels: Record<AlertLevel, string>;
}

/** MOCK: cảnh báo tài chính. Mỗi dòng có icon tam giác theo mức độ + nhãn mức độ (hairline, không lồng card). */
export const FinanceAlertsCard = ({ title, items, levelLabels }: FinanceAlertsCardProps) => (
  <SectionCard mock titlePill="warning" title={`${title} (${items.length})`}>
    <ul className="divide-border/70 divide-y">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
          <TriangleAlert className={cn("size-4 shrink-0", LEVEL_ICON_CLASS[item.level])} />
          <p className="text-foreground min-w-0 flex-1 text-sm leading-snug">{item.title}</p>
          <StatusBadge tone={LEVEL_TONE[item.level]} className="shrink-0">
            {levelLabels[item.level]}
          </StatusBadge>
        </li>
      ))}
    </ul>
  </SectionCard>
);
