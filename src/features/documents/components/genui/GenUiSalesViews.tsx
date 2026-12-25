"use client";

import { Fragment, type ReactNode } from "react";
import { ArrowRight, ExternalLink, FileText, Lightbulb, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { resolveBackendDocUrl } from "../ai-tools/ai-tools.schema";
import {
  safeHref,
  type ConsultationPlanArgs,
  type GenUiViewProps,
  type UpgradePathArgs,
} from "./genui.schema";
import { GenUiFrame } from "./GenUiFrame";

type PlanNeed = ConsultationPlanArgs["needs"][number];
type PlanStage = NonNullable<ConsultationPlanArgs["roadmap"]>[number];
type PlanAttachment = NonNullable<ConsultationPlanArgs["attachments"]>[number];

const PRIORITY_TONE: Record<NonNullable<PlanNeed["priority"]>, StatusTone> = {
  high: "warning",
  medium: "info",
  low: "neutral",
};

const SCENARIO_TONE: Record<ConsultationPlanArgs["scenario"], StatusTone> = {
  upsell: "success",
  roadmap: "info",
};

const PlanSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="min-w-0 space-y-1.5">
    <h5 className="text-muted-foreground text-xs font-semibold">{title}</h5>
    {children}
  </div>
);

const LevelBadge = ({ level }: { level?: string }) => {
  if (!level) return null;
  return (
    <StatusBadge tone="info" className="px-2 py-0 text-xs">
      {level}
    </StatusBadge>
  );
};

const PriorityBadge = ({ priority }: { priority?: PlanNeed["priority"] }) => {
  const t = useTranslations("documents.ai.genui.plan");
  if (!priority) return null;
  return (
    <StatusBadge tone={PRIORITY_TONE[priority]} className="px-2 py-0 text-xs">
      {t(`priority.${priority}`)}
    </StatusBadge>
  );
};

/** Up to this many stages always share the row; a longer roadmap scrolls sideways when the card is too narrow for it. */
const MAX_STAGES_IN_VIEW = 3;

/** One block per stage, joined by arrows: stacked in a narrow card, a single row from 36rem. */
const PlanRoadmap = ({ stages, label }: { stages: PlanStage[]; label: string }) => {
  const scrolls = stages.length > MAX_STAGES_IN_VIEW;

  return (
    <ol
      aria-label={label}
      tabIndex={scrolls ? 0 : undefined}
      className={cn(
        "flex flex-col gap-2 @min-[36rem]:flex-row",
        scrolls &&
          "focus-visible:ring-ring/50 rounded-xl focus-visible:ring-2 focus-visible:outline-none @min-[36rem]:overflow-x-auto @min-[36rem]:pb-2.5",
      )}
    >
      {stages.map((stage, index) => (
        <Fragment key={`${index}-${stage.title}`}>
          {index > 0 && (
            <li className="text-primary flex shrink-0 items-center justify-center" aria-hidden>
              <ArrowRight className="size-4 rotate-90 @min-[36rem]:rotate-0" />
            </li>
          )}
          <li
            className={cn(
              "border-border bg-muted/40 min-w-0 space-y-1 rounded-xl border p-3 wrap-break-word @min-[36rem]:flex-1",
              scrolls && "@min-[36rem]:min-w-64",
            )}
          >
            <p className="text-primary text-sm font-semibold tabular-nums">{index + 1}</p>
            <p className="text-foreground text-sm font-medium">{stage.title}</p>
            {Boolean(stage.timeframe) && (
              <p className="text-muted-foreground text-xs">{stage.timeframe}</p>
            )}
            {Boolean(stage.items?.length) && (
              <ul className="text-muted-foreground list-disc space-y-0.5 pl-4 text-xs">
                {stage.items?.map((item, itemIndex) => (
                  <li key={`${itemIndex}-${item}`}>{item}</li>
                ))}
              </ul>
            )}
          </li>
        </Fragment>
      ))}
    </ol>
  );
};

/** A BOD document opens through its file route; otherwise only a safe http(s) or BOD link is used. */
const attachmentHref = (item: PlanAttachment) =>
  resolveBackendDocUrl(item.source, item.document_id) ?? safeHref(item.href);

const chipClass =
  "border-border bg-card inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs wrap-break-word";

/** `ui_consultation_plan`: one customer's proposal (needs → solution and its level → delivery stages → questions → documents). */
export const GenUiConsultationPlanView = ({ args }: GenUiViewProps<ConsultationPlanArgs>) => {
  const t = useTranslations("documents.ai.genui.plan");

  return (
    <GenUiFrame
      icon={Lightbulb}
      title={t("title", { customer: args.customer })}
      aside={
        <StatusBadge tone={SCENARIO_TONE[args.scenario]}>
          {t(`scenario.${args.scenario}`)}
        </StatusBadge>
      }
      className="@container"
    >
      {Boolean(args.industry || args.summary) && (
        <div className="space-y-1">
          {Boolean(args.industry) && (
            <p className="text-muted-foreground text-xs">{args.industry}</p>
          )}
          {Boolean(args.summary) && (
            <p className="text-foreground text-sm leading-relaxed">{args.summary}</p>
          )}
        </div>
      )}

      {Boolean(args.current_systems?.length) && (
        <PlanSection title={t("currentSystems")}>
          <div className="flex flex-wrap gap-1.5">
            {args.current_systems?.map((name, index) => (
              <StatusBadge key={`${index}-${name}`} tone="neutral">
                {name}
              </StatusBadge>
            ))}
          </div>
        </PlanSection>
      )}

      <div className="grid gap-4 @min-[36rem]:grid-cols-2">
        <PlanSection title={t("needs")}>
          <ul className="divide-border divide-y">
            {args.needs.map((need, index) => (
              <li key={`${index}-${need.title}`} className="space-y-0.5 py-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-foreground text-sm font-medium">{need.title}</span>
                  <PriorityBadge priority={need.priority} />
                </div>
                {Boolean(need.detail) && (
                  <p className="text-muted-foreground text-xs leading-relaxed">{need.detail}</p>
                )}
              </li>
            ))}
          </ul>
        </PlanSection>

        <PlanSection title={t("solutions")}>
          <ul className="divide-border divide-y">
            {args.solutions.map((solution, index) => (
              <li key={`${index}-${solution.name}`} className="space-y-0.5 py-2">
                <div className="flex flex-wrap items-center gap-2">
                  <LevelBadge level={solution.level} />
                  <span className="text-foreground text-sm font-medium">{solution.name}</span>
                </div>
                {Boolean(solution.subsystems?.length) && (
                  <p className="text-foreground text-xs leading-relaxed">
                    {t("subsystems", { names: solution.subsystems?.join(", ") ?? "" })}
                  </p>
                )}
                <p className="text-muted-foreground text-xs leading-relaxed">{solution.reason}</p>
                {Boolean(solution.package) && (
                  <p className="text-foreground text-xs">
                    {t("package", { name: solution.package ?? "" })}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </PlanSection>
      </div>

      {args.roadmap && args.roadmap.length > 0 && (
        <PlanSection title={t("roadmap")}>
          <PlanRoadmap stages={args.roadmap} label={t("roadmap")} />
        </PlanSection>
      )}

      {Boolean(args.questions?.length) && (
        <PlanSection title={t("questions")}>
          <ol className="text-foreground list-decimal space-y-1.5 pl-5 text-sm">
            {args.questions?.map((item, index) => (
              <li key={`${index}-${item.question}`}>
                <span>{item.question}</span>
                {Boolean(item.purpose) && (
                  <span className="text-muted-foreground block text-xs">{item.purpose}</span>
                )}
              </li>
            ))}
          </ol>
        </PlanSection>
      )}

      {Boolean(args.attachments?.length) && (
        <PlanSection title={t("attachments")}>
          <div className="flex flex-wrap gap-1.5">
            {args.attachments?.map((item, index) => {
              const href = attachmentHref(item);
              const label = item.kind
                ? `${t(`attachmentKind.${item.kind}`)}: ${item.title}`
                : item.title;
              const key = `${index}-${item.title}`;
              if (!href) {
                return (
                  <span key={key} className={`${chipClass} text-muted-foreground`}>
                    <FileText className="size-3 shrink-0" aria-hidden />
                    {label}
                  </span>
                );
              }
              return (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("openDocument", { title: item.title })}
                  className={`${chipClass} text-foreground hover:border-primary/40 hover:text-primary transition-colors`}
                >
                  <FileText className="size-3 shrink-0" aria-hidden />
                  <span className="min-w-0">{label}</span>
                  <ExternalLink className="size-3 shrink-0 opacity-70" aria-hidden />
                </a>
              );
            })}
          </div>
        </PlanSection>
      )}

      {Boolean(args.next_step) && (
        <p className="border-border text-foreground border-t pt-3 text-sm">
          <span className="font-semibold">{t("nextStep")}: </span>
          {args.next_step}
        </p>
      )}
    </GenUiFrame>
  );
};

/** `ui_upgrade_path`: what to add after the solution a customer already has. Shown only when the user asks for it. */
export const GenUiUpgradePathView = ({ args }: GenUiViewProps<UpgradePathArgs>) => {
  const t = useTranslations("documents.ai.genui.upgradePath");

  return (
    <GenUiFrame icon={TrendingUp} title={t("title", { customer: args.customer })}>
      <PlanSection title={t("startingSolution")}>
        <p className="text-foreground text-sm">{args.starting_solution}</p>
      </PlanSection>

      <PlanSection title={t("items")}>
        <ol className="divide-border divide-y">
          {args.items.map((item, index) => (
            <li key={`${index}-${item.name}`} className="flex gap-3 py-2">
              <span className="text-primary text-sm font-semibold tabular-nums">{index + 1}</span>
              <div className="min-w-0 space-y-0.5 wrap-break-word">
                <p className="text-foreground text-sm font-medium">{item.name}</p>
                <p className="text-foreground text-sm leading-relaxed">{item.improves}</p>
                {Boolean(item.connects_to) && (
                  <p className="text-muted-foreground text-xs">
                    {t("connectsTo", { name: item.connects_to ?? "" })}
                  </p>
                )}
                {Boolean(item.when) && (
                  <p className="text-muted-foreground text-xs">
                    {t("when", { condition: item.when ?? "" })}
                  </p>
                )}
                {Boolean(item.package) && (
                  <p className="text-foreground text-xs">
                    {t("package", { name: item.package ?? "" })}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </PlanSection>
    </GenUiFrame>
  );
};
