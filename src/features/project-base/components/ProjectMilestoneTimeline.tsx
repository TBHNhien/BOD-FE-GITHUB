"use client";

import { CalendarDays, Clock, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import {
  MILESTONE_BADGE_TONE,
  MILESTONE_CARD_CLASS,
  MilestoneIcon,
  MilestoneMarkerRow,
  type MilestoneKey,
  type MilestoneState,
} from "@/features/projects";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";

export type { MilestoneKey, MilestoneState };

export interface MilestoneStep {
  key: MilestoneKey;
  title: string;
  /** `YYYY-MM-DD`; `null` = chưa nhập. */
  planned: string | null;
  actual: string | null;
  state: MilestoneState;
}

const DateRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string | null;
}) => (
  <p className="text-muted-foreground flex items-center gap-1.5 text-xs whitespace-nowrap">
    <Icon aria-hidden className="size-3.5 shrink-0" />
    {label}:
    <span className="text-foreground font-semibold tabular-nums">{formatDisplayDate(value)}</span>
  </p>
);

/**
 * Tiến Trình 5 mốc: thanh vòng số 01–05 ở trên, dưới mỗi vòng một thẻ (biểu tượng màu · tên ·
 * trạng thái · ngày Dự Kiến / Thực Tế). Thẻ cha hẹp không đủ chỗ → cuộn ngang, giữ thứ tự trái → phải.
 */
export const ProjectMilestoneTimeline = ({
  steps,
  ariaLabel,
}: {
  steps: readonly MilestoneStep[];
  ariaLabel: string;
}) => {
  const t = useTranslations("projectBase.detail.progress");

  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-1">
      <ol aria-label={ariaLabel} className="flex min-w-max items-stretch">
        {steps.map((step, i) => {
          const nextStep = steps.at(i + 1);
          return (
            <li key={step.key} className="flex min-w-56 flex-1 flex-col gap-3">
              <MilestoneMarkerRow index={i} state={step.state} nextState={nextStep?.state} />
              <div
                className={cn(
                  "bg-card mx-1.5 flex flex-1 flex-col items-center gap-3 rounded-2xl border px-3 py-4 shadow-2xs",
                  MILESTONE_CARD_CLASS[step.state],
                )}
              >
                <MilestoneIcon milestoneKey={step.key} />
                <p className="text-foreground text-center text-base leading-snug font-semibold">
                  {step.title}
                </p>
                <StatusBadge tone={MILESTONE_BADGE_TONE[step.state]} className="whitespace-nowrap">
                  {t(`states.${step.state}`)}
                </StatusBadge>
                <div className="border-border bg-muted/40 mt-auto w-full space-y-1.5 rounded-xl border px-3 py-2">
                  <DateRow icon={CalendarDays} label={t("planned")} value={step.planned} />
                  <DateRow icon={Clock} label={t("actual")} value={step.actual} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
