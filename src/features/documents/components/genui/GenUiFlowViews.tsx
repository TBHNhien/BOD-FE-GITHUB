"use client";

import {
  ArrowDown,
  CheckCircle2,
  Circle,
  CircleDot,
  History,
  ListChecks,
  MinusCircle,
  Workflow,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatGenUiWhen } from "./genui-format";
import {
  safeHref,
  type GenUiStepStatus,
  type GenUiViewProps,
  type StepsArgs,
  type TimelineArgs,
  type WorkflowArgs,
} from "./genui.schema";
import { GenUiFrame } from "./GenUiFrame";

const STATUS_MARKER: Record<GenUiStepStatus, { icon: LucideIcon; className: string }> = {
  done: { icon: CheckCircle2, className: "text-success" },
  active: { icon: CircleDot, className: "text-primary" },
  failed: { icon: XCircle, className: "text-destructive" },
  skipped: { icon: MinusCircle, className: "text-muted-foreground" },
  pending: { icon: Circle, className: "text-muted-foreground" },
};

const StepMarker = ({ status }: { status: GenUiStepStatus | undefined }) => {
  const t = useTranslations("documents.ai.genui");
  const marker = STATUS_MARKER[status ?? "pending"];
  const Icon = marker.icon;
  return (
    <Icon
      className={cn("mt-0.5 size-4 shrink-0", marker.className)}
      aria-label={t(`stepStatus.${status ?? "pending"}`)}
    />
  );
};

const DoneCount = ({ statuses }: { statuses: (GenUiStepStatus | undefined)[] }) => {
  const t = useTranslations("documents.ai.genui");
  const done = statuses.filter((s) => s === "done").length;
  return (
    <div className="flex w-40 items-center gap-2">
      <ProgressBar
        value={statuses.length ? (done / statuses.length) * 100 : 0}
        ariaLabel={t("doneCount", { done, total: statuses.length })}
        className="flex-1"
      />
      <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
        {t("doneCount", { done, total: statuses.length })}
      </span>
    </div>
  );
};

export const GenUiStepsView = ({ args }: GenUiViewProps<StepsArgs>) => (
  <GenUiFrame
    icon={ListChecks}
    title={args.title}
    aside={<DoneCount statuses={args.steps.map((s) => s.status)} />}
  >
    <ol className="space-y-2.5">
      {args.steps.map((step, index) => (
        <li key={step.id ?? index} className="flex items-start gap-2.5">
          <StepMarker status={step.status} />
          <div className="min-w-0 space-y-0.5">
            <p
              className={cn(
                "text-sm font-semibold",
                step.status === "skipped"
                  ? "text-muted-foreground line-through"
                  : "text-foreground",
              )}
            >
              {step.title}
            </p>
            {step.description && (
              <p className="text-muted-foreground text-xs">{step.description}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  </GenUiFrame>
);

const TONE_DOT: Record<NonNullable<TimelineArgs["events"][number]["tone"]>, string> = {
  neutral: "bg-muted-foreground",
  info: "bg-chart-4",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-destructive",
};

export const GenUiTimelineView = ({ args }: GenUiViewProps<TimelineArgs>) => (
  <GenUiFrame icon={History} title={args.title}>
    <ol className="border-border ml-1.5 space-y-4 border-l pl-5">
      {args.events.map((event, index) => {
        const href = safeHref(event.href);
        return (
          <li key={`${event.time}-${index}`} className="relative space-y-0.5">
            <span
              className={cn(
                "ring-card absolute top-1 -left-[1.6rem] size-2.5 rounded-full ring-4",
                TONE_DOT[event.tone ?? "neutral"],
              )}
              aria-hidden
            />
            <p className="text-muted-foreground text-xs tabular-nums">
              {formatGenUiWhen(event.time)}
            </p>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-sm font-semibold hover:underline"
              >
                {event.title}
              </a>
            ) : (
              <p className="text-foreground text-sm font-semibold">{event.title}</p>
            )}
            {event.description && (
              <p className="text-muted-foreground text-xs">{event.description}</p>
            )}
          </li>
        );
      })}
    </ol>
  </GenUiFrame>
);

/** A step sits one stage after the latest step it waits for; steps of a stage run side by side. */
const groupStages = (steps: WorkflowArgs["steps"]) => {
  const stageOf = new Map<string, number>();
  for (const step of steps) {
    const depStages = (step.depends_on ?? [])
      .map((id) => stageOf.get(id))
      .filter((n): n is number => n !== undefined);
    stageOf.set(step.id, depStages.length ? Math.max(...depStages) + 1 : 0);
  }
  const stages: WorkflowArgs["steps"][] = [];
  for (const step of steps) {
    const stage = stageOf.get(step.id) ?? 0;
    (stages[stage] ??= []).push(step);
  }
  return stages.filter(Boolean);
};

export const GenUiWorkflowView = ({ args }: GenUiViewProps<WorkflowArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const titles = new Map(args.steps.map((s) => [s.id, s.title]));
  const stages = groupStages(args.steps);

  return (
    <GenUiFrame
      icon={Workflow}
      title={args.title}
      aside={<DoneCount statuses={args.steps.map((s) => s.status)} />}
    >
      {args.summary && <p className="text-muted-foreground text-xs">{args.summary}</p>}
      <div className="space-y-2">
        {stages.map((stage, index) => (
          <div key={index} className="space-y-2">
            {index > 0 && (
              <ArrowDown className="text-muted-foreground mx-auto size-4" aria-hidden />
            )}
            <p className="text-muted-foreground text-xs font-medium">
              {t("stage", { n: index + 1 })}
            </p>
            <div className="@container">
              <div className="grid grid-cols-1 gap-2 @min-[28rem]:grid-cols-2 @min-[44rem]:grid-cols-3">
                {stage.map((step) => (
                  <div
                    key={step.id}
                    className="bg-muted/40 flex items-start gap-2.5 rounded-xl px-3 py-2.5"
                  >
                    <StepMarker status={step.status} />
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-foreground text-sm font-semibold">{step.title}</p>
                      {step.description && (
                        <p className="text-muted-foreground text-xs">{step.description}</p>
                      )}
                      {Boolean(step.depends_on?.length) && (
                        <p className="text-muted-foreground text-xs">
                          {t("waitsFor", {
                            steps: (step.depends_on ?? [])
                              .map((id) => titles.get(id) ?? id)
                              .join(", "),
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </GenUiFrame>
  );
};
