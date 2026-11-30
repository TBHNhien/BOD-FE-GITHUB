"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, Page, toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { CrmWorkflowStep } from "../crm-demo.data";
import { useCrmBundle } from "../hooks/useCrmBundle";
import {
  CRM_CARD_CLASS,
  CrmKeyValueList,
  CrmKpiCard,
  CrmMissingRecord,
  CrmPageSkeleton,
} from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";

interface CrmOpportunityDetailViewProps {
  id: string;
}

type StepState = "done" | "current" | "upcoming";

const getStepState = (index: number, currentIndex: number): StepState => {
  if (index < currentIndex) return "done";
  if (index === currentIndex) return "current";
  return "upcoming";
};

const STEP_CIRCLE_CLASS: Record<StepState, string> = {
  done: "bg-success text-primary-foreground shadow-xs",
  current: "bg-primary text-primary-foreground ring-primary/20 scale-110 shadow-sm ring-4",
  upcoming: "bg-muted text-muted-foreground",
};

const STEP_STATUS_KEY: Record<StepState, "statusDone" | "statusCurrent" | "statusUpcoming"> = {
  done: "statusDone",
  current: "statusCurrent",
  upcoming: "statusUpcoming",
};

const STEP_STATUS_CLASS: Record<StepState, string> = {
  done: "text-success",
  current: "text-primary",
  upcoming: "text-muted-foreground",
};

export const CrmOpportunityDetailView = ({ id }: CrmOpportunityDetailViewProps) => {
  const t = useTranslations("crmDemo");
  const router = useRouter();
  const { data: bundle } = useCrmBundle();
  const [stepOverride, setStepOverride] = useState<CrmWorkflowStep | null>(null);

  if (!bundle) return <CrmPageSkeleton />;

  const pipelineBreadcrumb = [
    { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
    { label: t("subNav.opportunities"), href: PATHS.CRM.OPPORTUNITIES },
  ];

  const opportunity = bundle.opportunities.find((item) => item.id === id);

  if (!opportunity) {
    return (
      <Page title={t("notFound.title")} breadcrumb={pipelineBreadcrumb}>
        <CrmMissingRecord backHref={PATHS.CRM.OPPORTUNITIES} backLabel={t("notFound.back")} />
      </Page>
    );
  }

  const steps = bundle.workflowSteps;
  const step = stepOverride ?? opportunity.workflowStep;
  const currentIndex = steps.indexOf(step);
  const nextStep = steps[currentIndex + 1] ?? null;
  const prevStep = currentIndex > 0 ? (steps[currentIndex - 1] ?? null) : null;
  const progressPercent = steps.length > 1 ? (currentIndex / (steps.length - 1)) * 100 : 0;

  const moveTo = (target: CrmWorkflowStep) => {
    setStepOverride(target);
    toast.success(t("opportunityDetail.advancedToast", { stage: t(`workflow.${target}`) }));
  };

  return (
    <Page
      title={t("opportunityDetail.pageTitle", { company: opportunity.company })}
      breadcrumb={[...pipelineBreadcrumb, { label: opportunity.company }]}
      actions={
        <>
          <AppButton
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.CRM.OPPORTUNITIES)}
          >
            {t("opportunityDetail.backToPipeline")}
          </AppButton>
          {prevStep !== null && (
            <AppButton variant="outline" onClick={() => moveTo(prevStep)}>
              {t("opportunityDetail.backStage")}
            </AppButton>
          )}
          {nextStep !== null && (
            <AppButton
              variant="default"
              leftIcon={<ArrowRight className="size-4" />}
              onClick={() => moveTo(nextStep)}
            >
              {t("opportunityDetail.advanceTo", { stage: t(`workflow.${nextStep}`) })}
            </AppButton>
          )}
        </>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <CrmKpiCard
            label={t("fields.value")}
            value={formatBillionVnd(opportunity.valueBillion)}
          />
          <CrmKpiCard
            label={t("fields.probability")}
            value={t("opportunity.probability", { value: opportunity.probability })}
          />
          <CrmKpiCard label={t("fields.stage")} value={t(`workflow.${step}`)} />
          <CrmKpiCard label={t("fields.owner")} value={opportunity.owner} />
        </div>

        <section data-mock className={cn(CRM_CARD_CLASS, "space-y-5")}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {t("workflow.title")}
            </h2>
            <p className="text-muted-foreground text-xs">{t("workflow.hint")}</p>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="bg-muted absolute top-5 right-[12.5%] left-[12.5%] hidden h-1 overflow-hidden rounded-full md:block"
            >
              <div
                className="bg-success h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ol className="relative grid grid-cols-2 gap-4 md:grid-cols-4">
              {steps.map((workflowStep, index) => {
                const state = getStepState(index, currentIndex);
                return (
                  <li
                    key={workflowStep}
                    aria-current={state === "current" ? "step" : undefined}
                    className="flex flex-col items-center gap-2 px-2 py-1 text-center"
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-all duration-300 ease-out",
                        STEP_CIRCLE_CLASS[state],
                      )}
                    >
                      {state === "done" ? <Check aria-hidden className="size-4" /> : index + 1}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-semibold transition-colors duration-300",
                        state === "upcoming" ? "text-muted-foreground" : "text-foreground",
                      )}
                    >
                      {t(`workflow.${workflowStep}`)}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-medium transition-colors duration-300",
                        STEP_STATUS_CLASS[state],
                      )}
                    >
                      {t(`workflow.${STEP_STATUS_KEY[state]}`)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section data-mock className={cn(CRM_CARD_CLASS, "space-y-4")}>
            <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {t("opportunityDetail.proposalTitle")}
            </h2>
            <CrmKeyValueList
              rows={[
                { label: t("fields.package"), value: opportunity.packageName },
                { label: t("fields.products"), value: opportunity.products },
                { label: t("fields.attachments"), value: opportunity.attachments },
              ]}
            />
          </section>

          <section data-mock className={cn(CRM_CARD_CLASS, "space-y-4")}>
            <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {t("opportunityDetail.todoTitle")}
            </h2>
            <ul className="divide-border divide-y">
              {opportunity.todos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0"
                >
                  <span className="text-foreground">{todo.title}</span>
                  <span className="text-muted-foreground shrink-0 text-xs font-medium tabular-nums">
                    {todo.dueDate}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Page>
  );
};
