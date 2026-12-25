"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { type MilestonePhaseOption } from "@/features/projects";
import { Skeleton, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { ProjectMilestoneTimeline, type MilestoneStep } from "./ProjectMilestoneTimeline";

/** Mũi tên chỉ sang phải (thẻ đủ rộng): cạnh phải nhọn, cạnh trái lõm trừ giai đoạn đầu. */
const ARROW_FIRST =
  "@min-[40rem]:rounded-none @min-[40rem]:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%)]";
const ARROW =
  "@min-[40rem]:rounded-none @min-[40rem]:pl-7 @min-[40rem]:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%,16px_50%)]";

const MilestonesLoading = () => (
  <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
    {Array.from({ length: 5 }).map((_, idx) => (
      <Skeleton key={idx} className="h-40 min-w-32 flex-1 basis-0 rounded-2xl" />
    ))}
  </div>
);

/**
 * Tiến Trình theo giai đoạn (BOD 18/12/2026): mỗi giai đoạn là một mũi tên nối đuôi theo `sequence`.
 * Chỉ một giai đoạn mở: mũi tên giãn ra, 5 mốc hiện full chiều rộng thẻ bên dưới dải mũi tên; bấm giai đoạn khác
 * thì giai đoạn đang mở thu lại. Mặc định mở `milestonePhaseId` BE trả; mũi tên thu gọn cùng một màu xanh nhạt (BOD 18/12/2026).
 * Thẻ hẹp (< 40rem) → accordion dọc, 5 mốc nằm ngay dưới giai đoạn đang mở.
 */
export const ProjectPhaseArrowTimeline = ({
  phases,
  selectedPhaseId,
  onSelect,
  steps,
  isLoading,
  isStale,
  ariaLabel,
}: {
  phases: readonly MilestonePhaseOption[];
  selectedPhaseId: number | null;
  onSelect: (phaseId: number) => void;
  steps: readonly MilestoneStep[];
  isLoading: boolean;
  /** `steps` còn là của giai đoạn trước (đang tải giai đoạn mới). */
  isStale: boolean;
  ariaLabel: string;
}) => {
  const t = useTranslations("projectBase.detail.progress");
  const tStatus = useTranslations("projects.phaseStatus");
  const tMilestones = useTranslations("projects.milestones");
  const baseId = useId();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const moveTo = (index: number) => {
    const phase = phases.at(index);
    if (!phase) return;
    onSelect(phase.id);
    buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveTo(Math.min(index + 1, phases.length - 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveTo(Math.max(index - 1, 0));
    }
  };

  if (phases.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground text-sm">{tMilestones("noPhase")}</p>
        <ProjectMilestoneTimeline steps={steps} ariaLabel={ariaLabel} />
      </div>
    );
  }

  const openPanelIds = `${baseId}-milestones ${baseId}-milestones-stacked`;
  const milestones = isLoading ? (
    <MilestonesLoading />
  ) : (
    <div aria-busy={isStale} className={cn("transition-opacity", isStale && "opacity-50")}>
      <ProjectMilestoneTimeline steps={steps} ariaLabel={ariaLabel} />
    </div>
  );

  return (
    <div className="@container">
      <ol
        aria-label={t("phasesAria")}
        className="flex flex-col gap-2 @min-[40rem]:flex-row @min-[40rem]:items-start @min-[40rem]:gap-0"
      >
        {phases.map((phase, index) => {
          const isOpen = phase.id === selectedPhaseId;
          const order = String(index + 1).padStart(2, "0");
          return (
            <li
              key={phase.id}
              className={cn(
                "min-w-0 transition-[flex-grow] duration-200 ease-out",
                index > 0 && "@min-[40rem]:-ml-2",
                isOpen ? "@min-[40rem]:grow" : "@min-[40rem]:w-20 @min-[40rem]:shrink-0",
              )}
            >
              <button
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-label={isOpen ? undefined : `${order}. ${phase.name}`}
                title={isOpen ? undefined : phase.name}
                aria-controls={isOpen ? openPanelIds : undefined}
                onClick={() => onSelect(phase.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "focus-visible:ring-ring/50 flex h-14 w-full items-center gap-3 rounded-xl px-4 text-left transition-colors outline-none focus-visible:ring-2 @min-[40rem]:pr-6",
                  !isOpen && "@min-[40rem]:justify-center",
                  index === 0 ? ARROW_FIRST : ARROW,
                  isOpen
                    ? "bg-primary text-primary-foreground"
                    : "bg-success-soft text-primary hover:bg-success-soft/70",
                )}
              >
                <span className={cn("shrink-0 text-lg leading-none font-extrabold tabular-nums")}>
                  {order}
                </span>
                <span
                  className={cn("flex min-w-0 flex-1 flex-col", !isOpen && "@min-[40rem]:hidden")}
                >
                  <TruncatedText
                    as="span"
                    lines={1}
                    text={phase.name}
                    className={cn(
                      "text-sm leading-snug font-semibold",
                      !isOpen && "text-foreground",
                    )}
                  />
                  <span
                    className={cn(
                      "truncate text-xs leading-snug",
                      isOpen ? "text-primary-foreground/85" : "text-muted-foreground",
                    )}
                  >
                    {tStatus(phase.status)}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 shrink-0 transition-transform @min-[40rem]:hidden",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              {isOpen && (
                <div
                  id={`${baseId}-milestones-stacked`}
                  role="region"
                  aria-label={ariaLabel}
                  className="pt-4 @min-[40rem]:hidden"
                >
                  {milestones}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div
        id={`${baseId}-milestones`}
        role="region"
        aria-label={ariaLabel}
        className="hidden pt-5 @min-[40rem]:block"
      >
        {milestones}
      </div>
    </div>
  );
};
