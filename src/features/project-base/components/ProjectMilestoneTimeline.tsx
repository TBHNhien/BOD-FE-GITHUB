"use client";

import {
  CalendarDays,
  BadgeCheck,
  BriefcaseBusiness,
  Clock,
  FileSignature,
  Handshake,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";

/** `done` = Hoàn Thành · `current` = Đang Thực Hiện · `pending` = Chưa Bắt Đầu. */
export type MilestoneState = "done" | "current" | "pending";

export type MilestoneKey = "kickoff" | "finalRequirement" | "develop" | "uat" | "golive";

export interface MilestoneStep {
  key: MilestoneKey;
  title: string;
  /** `YYYY-MM-DD`; `null` = chưa nhập. */
  planned: string | null;
  actual: string | null;
  state: MilestoneState;
}

/**
 * Biểu tượng + màu riêng của từng mốc (thiết kế BOD gửi 17/12) — màu theo mốc, trạng thái nằm ở nhãn.
 * Biểu tượng kiểu kinh doanh (BOD 17/12): bắt tay · ký yêu cầu · triển khai · nghiệm thu · về đích.
 */
const MILESTONE_LOOK: Record<MilestoneKey, { icon: LucideIcon; circle: string; tone: string }> = {
  kickoff: {
    icon: Handshake,
    circle: "border-chart-4/50 bg-chart-4/10 ring-chart-4/8",
    tone: "text-chart-4",
  },
  finalRequirement: {
    icon: FileSignature,
    circle: "border-chart-5/50 bg-chart-5/10 ring-chart-5/8",
    tone: "text-chart-5",
  },
  develop: {
    icon: BriefcaseBusiness,
    circle: "border-chart-7/50 bg-chart-7/10 ring-chart-7/8",
    tone: "text-chart-7",
  },
  uat: {
    icon: BadgeCheck,
    circle: "border-chart-2/60 bg-chart-2/12 ring-chart-2/10",
    tone: "text-warning",
  },
  golive: {
    icon: Trophy,
    circle: "border-chart-1/50 bg-chart-1/10 ring-chart-1/8",
    tone: "text-chart-1",
  },
};

const CARD_CLASS: Record<MilestoneState, string> = {
  done: "border-success/50",
  current: "border-success/50",
  pending: "border-border",
};

/** Vòng số trên thanh tiến trình. */
const MARKER_CLASS: Record<MilestoneState, string> = {
  done: "border-success bg-success text-background",
  current: "border-success bg-success text-background",
  pending: "border-muted-foreground/40 bg-card text-muted-foreground",
};

/** Đoạn nối dẫn vào một mốc: đã tới (Hoàn Thành / Đang Thực Hiện) = xanh lá nét liền · Chưa Bắt Đầu = xám nét đứt. */
const LINE_CLASS: Record<MilestoneState, string> = {
  done: "border-success border-solid",
  current: "border-success border-solid",
  pending: "border-muted-foreground/40 border-dashed",
};

const BADGE_TONE: Record<MilestoneState, StatusTone> = {
  done: "success",
  current: "info",
  pending: "neutral",
};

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
          const look = MILESTONE_LOOK[step.key];
          const nextStep = steps.at(i + 1);
          return (
            <li key={step.key} className="flex min-w-43 flex-1 flex-col gap-3">
              {/* Nửa trái = đoạn dẫn vào mốc này, nửa phải = đoạn dẫn vào mốc sau → đường liền mạch giữa các cột. */}
              <div aria-hidden className="flex items-center">
                <span
                  className={cn(
                    "flex-1 border-t-2",
                    i === 0 ? "invisible" : LINE_CLASS[step.state],
                  )}
                />
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums",
                    MARKER_CLASS[step.state],
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 border-t-2",
                    nextStep ? LINE_CLASS[nextStep.state] : "invisible",
                  )}
                />
              </div>
              <div
                className={cn(
                  "bg-card mx-1.5 flex flex-1 flex-col items-center gap-3 rounded-2xl border px-3 py-4 shadow-2xs",
                  CARD_CLASS[step.state],
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-16 shrink-0 items-center justify-center rounded-full border-2 ring-4",
                    look.circle,
                  )}
                >
                  <look.icon className={cn("size-7", look.tone)} strokeWidth={1.6} />
                </span>
                <p className="text-foreground text-center text-base leading-snug font-semibold">
                  {step.title}
                </p>
                <StatusBadge tone={BADGE_TONE[step.state]} className="whitespace-nowrap">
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
