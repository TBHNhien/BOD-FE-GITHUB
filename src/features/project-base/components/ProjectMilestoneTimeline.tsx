"use client";

import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import {
  MILESTONE_BADGE_TONE,
  MILESTONE_CARD_CLASS,
  MILESTONE_LINE_CLASS,
  MilestoneIcon,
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

/** Một cột ngày trong ô 2 cột Dự Kiến | Thực Tế: nhãn ở trên, ngày ở dưới. */
const DateCell = ({ label, value }: { label: string; value: string | null }) => (
  <div className="min-w-0 px-1 py-1.5 text-center">
    <p className="text-muted-foreground text-xs whitespace-nowrap">{label}</p>
    <p className="text-foreground text-xs font-semibold whitespace-nowrap tabular-nums">
      {formatDisplayDate(value)}
    </p>
  </div>
);

/**
 * Tiến Trình 5 mốc: mỗi mốc một thẻ (biểu tượng màu · tên · trạng thái · ngày Dự Kiến / Thực Tế), không có thanh
 * vòng số phía trên (BOD 18/12/2026). Giữa hai thẻ là mũi tên dẫn vào mốc sau: mốc sau đã tới
 * (Hoàn Thành / Đang Thực Hiện) = xanh lá nét liền · Chưa Bắt Đầu = xám nét đứt. 5 thẻ co đều theo thẻ cha để hiện đủ một hàng; ô ngày 2 cột khi thẻ ≥ 11.5rem, hẹp hơn thì Dự Kiến / Thực Tế xuống hàng.
 * Chỉ khi thẻ cha quá hẹp (mỗi thẻ < `min-w-32`, ví dụ điện thoại) mới cuộn ngang, giữ thứ tự trái → phải.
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
      <ol aria-label={ariaLabel} className="flex items-stretch">
        {steps.map((step, i) => {
          return (
            <Fragment key={step.key}>
              {i > 0 && (
                <li aria-hidden className="flex w-6 shrink-0 items-center">
                  <span className={cn("flex-1 border-t-2", MILESTONE_LINE_CLASS[step.state])} />
                  <ChevronRight
                    strokeWidth={2.5}
                    className={cn(
                      "-ml-2 size-4 shrink-0",
                      step.state === "pending" ? "text-muted-foreground/40" : "text-success",
                    )}
                  />
                </li>
              )}
              <li className="@container flex min-w-32 flex-1 basis-0 flex-col">
                <div
                  className={cn(
                    "bg-card flex flex-1 flex-col items-center gap-2 rounded-2xl border p-3 shadow-2xs",
                    MILESTONE_CARD_CLASS[step.state],
                  )}
                >
                  <MilestoneIcon milestoneKey={step.key} size="sm" />
                  <p className="text-foreground flex min-h-10 items-center justify-center text-center text-sm leading-snug font-semibold">
                    {step.title}
                  </p>
                  <StatusBadge
                    tone={MILESTONE_BADGE_TONE[step.state]}
                    className="whitespace-nowrap"
                  >
                    {t(`states.${step.state}`)}
                  </StatusBadge>
                  <div className="border-border bg-muted/40 divide-border mt-auto grid w-full grid-cols-1 divide-y rounded-xl border @min-[11.5rem]:grid-cols-2 @min-[11.5rem]:divide-x @min-[11.5rem]:divide-y-0">
                    <DateCell label={t("planned")} value={step.planned} />
                    <DateCell label={t("actual")} value={step.actual} />
                  </div>
                </div>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
};
