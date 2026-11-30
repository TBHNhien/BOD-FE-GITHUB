"use client";

import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import type { ActivityItem } from "../../types/executive.type";

interface ActivitiesCardProps {
  items: readonly ActivityItem[];
}

/** MOCK: nhật ký hoạt động điều hành tổng hợp chưa có trên BE. */
export const ActivitiesCard = ({ items }: ActivitiesCardProps) => {
  const t = useTranslations("overview.executive.activities");

  return (
    <SectionCard mock title={t("title")}>
      <ul className="divide-border/70 divide-y">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="flex items-start gap-2.5">
              <CircleCheck className="text-primary mt-0.5 size-4 shrink-0" />
              <span className="text-foreground text-sm leading-snug">{item.title}</span>
            </span>
            <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
              {item.timeText}
            </span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
