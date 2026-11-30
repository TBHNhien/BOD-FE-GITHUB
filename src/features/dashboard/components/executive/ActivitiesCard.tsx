"use client";

import { CircleCheck, FileSignature, Rocket, UserPlus, Users, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import type { ActivityItem, ActivityKind } from "../../types/executive.type";

const KIND_ICON: Record<ActivityKind, LucideIcon> = {
  project: CircleCheck,
  contract: FileSignature,
  lead: UserPlus,
  hiring: Users,
  release: Rocket,
};

interface ActivitiesCardProps {
  items: readonly ActivityItem[];
}

/** MOCK: nhật ký hoạt động điều hành tổng hợp chưa có trên BE. Mỗi dòng có icon theo loại hoạt động. */
export const ActivitiesCard = ({ items }: ActivitiesCardProps) => {
  const t = useTranslations("overview.executive.activities");

  return (
    <SectionCard mock title={t("title")}>
      <ul className="divide-border/70 divide-y">
        {items.map((item) => {
          const Icon = KIND_ICON[item.kind];
          return (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="flex items-start gap-2.5">
                <span className="bg-brand-soft text-primary flex size-7 shrink-0 items-center justify-center rounded-lg">
                  <Icon className="size-4" />
                </span>
                <span className="text-foreground pt-0.5 text-sm leading-snug">{item.title}</span>
              </span>
              <span className="text-muted-foreground shrink-0 pt-1 text-xs tabular-nums">
                {item.timeText}
              </span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
