"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, Page, toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { CRM_OPPORTUNITIES, CRM_WORKFLOW_STEPS, type CrmWorkflowStep } from "../crm-demo.data";
import {
  CRM_CARD_CLASS,
  CrmKeyValueList,
  CrmKpiCard,
  CrmMissingRecord,
  CrmSubNav,
} from "../components/crm-ui";

interface CrmOpportunityDetailViewProps {
  id: string;
}

type StepState = "done" | "current" | "upcoming";

const getStepState = (index: number, currentIndex: number): StepState => {
  if (index < currentIndex) return "done";
  if (index === currentIndex) return "current";
  return "upcoming";
};

export const CrmOpportunityDetailView = ({ id }: CrmOpportunityDetailViewProps) => {
  const t = useTranslations("crmDemo");
  const router = useRouter();
  const opportunity = CRM_OPPORTUNITIES.find((item) => item.id === id);
  const [step, setStep] = useState<CrmWorkflowStep>(opportunity?.workflowStep ?? "proposal");

  const pipelineBreadcrumb = [
    { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
    { label: t("subNav.opportunities"), href: PATHS.CRM.OPPORTUNITIES },
  ];

  if (!opportunity) {
    return (
      <Page title={t("notFound.title")} breadcrumb={pipelineBreadcrumb}>
        <CrmMissingRecord backHref={PATHS.CRM.OPPORTUNITIES} backLabel={t("notFound.back")} />
      </Page>
    );
  }

  const currentIndex = CRM_WORKFLOW_STEPS.indexOf(step);
  const nextStep = CRM_WORKFLOW_STEPS[currentIndex + 1] ?? null;
  const progressPercent =
    CRM_WORKFLOW_STEPS.length > 1 ? (currentIndex / (CRM_WORKFLOW_STEPS.length - 1)) * 100 : 0;

  const handleSelectStep = (targetStep: CrmWorkflowStep) => {
    if (targetStep === step) return;
    setStep(targetStep);
    toast.success(
      t("opportunityDetail.advancedToast", {
        stage: t(`workflow.${targetStep}`),
      }),
    );
  };

  const handleAdvance = () => {
    if (!nextStep) return;
    handleSelectStep(nextStep);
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
          {nextStep !== null && (
            <AppButton
              variant="default"
              leftIcon={<ArrowRight className="size-4" />}
              onClick={handleAdvance}
            >
              {t("opportunityDetail.advanceTo", {
                stage: t(`workflow.${nextStep}`),
              })}
            </AppButton>
          )}
        </>
      }
    >
      <div className="space-y-6">
        <CrmSubNav active="opportunities" />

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

        <section className={cn(CRM_CARD_CLASS, "space-y-5")}>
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
              {CRM_WORKFLOW_STEPS.map((workflowStep, index) => {
                const state = getStepState(index, currentIndex);
                let circleClass = "bg-muted text-muted-foreground hover:bg-muted/80";
                let statusText = t("workflow.statusUpcoming");
                let statusClass = "text-muted-foreground";

                if (state === "done") {
                  circleClass = "bg-success text-primary-foreground shadow-xs";
                  statusText = t("workflow.statusDone");
                  statusClass = "text-success";
                } else if (state === "current") {
                  circleClass =
                    "bg-primary text-primary-foreground ring-primary/20 scale-110 shadow-sm ring-4";
                  statusText = t("workflow.statusCurrent");
                  statusClass = "text-primary";
                }

                return (
                  <li key={workflowStep} className="flex flex-col items-center text-center">
                    <button
                      type="button"
                      onClick={() => handleSelectStep(workflowStep)}
                      aria-current={state === "current" ? "step" : undefined}
                      className="group focus-visible:ring-ring flex flex-col items-center gap-2 rounded-xl px-2 py-1 transition-transform duration-200 focus-visible:ring-2 focus-visible:outline-none"
                    >
                      <span
                        className={cn(
                          "flex size-10 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-all duration-300 ease-out group-hover:scale-105",
                          circleClass,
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
                          statusClass,
                        )}
                      >
                        {statusText}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section className={cn(CRM_CARD_CLASS, "space-y-4")}>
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

          <section className={cn(CRM_CARD_CLASS, "space-y-4")}>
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
