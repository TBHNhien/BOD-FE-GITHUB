"use client";

import { SectionCard, StatusBadge, type StatusTone } from "@/shared/components";
import type { AlertItem, AlertLevel } from "../../types/executive.type";

const LEVEL_TONE: Record<AlertLevel, StatusTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

interface AlertListCardProps {
  title: string;
  items: readonly AlertItem[];
  levelLabels: Record<AlertLevel, string>;
  mock?: boolean;
}

/** Danh sách cảnh báo dạng dòng ngăn bằng hairline (không lồng card). */
export const AlertListCard = ({ title, items, levelLabels, mock = true }: AlertListCardProps) => (
  <SectionCard titlePill="warning" title={`${title} (${items.length})`} mock={mock}>
    <ul className="divide-border/70 divide-y">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
        >
          <p className="text-foreground text-sm leading-snug">{item.title}</p>
          <StatusBadge tone={LEVEL_TONE[item.level]} className="shrink-0">
            {levelLabels[item.level]}
          </StatusBadge>
        </li>
      ))}
    </ul>
  </SectionCard>
);
