"use client";

import { useQuery } from "@tanstack/react-query";
import { Building2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import { ErrorState, PageLoading, SettingsSectionPage } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import {
  ContractStepEditor,
  DeploymentStepEditor,
  DocumentsStepEditor,
  ProposalStepEditor,
  QuotationStepEditor,
} from "../components/StepEditors";
import { CostBar } from "../components/CostBar";
import { ProgressRing } from "../components/ProgressRing";
import { WorkflowJourney } from "../components/WorkflowJourney";
import { isStepKey, STEP_KEYS } from "../constants/workflow.constants";
import { workflowQueries } from "../queries/workflow.queries";
import type { WorkflowProcess, WorkflowStepKey } from "../types/workflow.type";
import { currentStep, doneCount, quotationTotal } from "../utils/workflow.utils";

const StepEditor = ({ step, process }: { step: WorkflowStepKey; process: WorkflowProcess }) => {
  switch (step) {
    case "PROPOSAL":
      return <ProposalStepEditor process={process} />;
    case "DOCUMENTS":
      return <DocumentsStepEditor process={process} />;
    case "QUOTATION":
      return <QuotationStepEditor process={process} />;
    case "CONTRACT":
      return <ContractStepEditor process={process} />;
    case "DEPLOYMENT":
      return <DeploymentStepEditor process={process} />;
  }
};

/** Chi tiết một quy trình: dải 5 bước (bấm để chọn) + phần chỉnh sửa của bước đang chọn. Dữ liệu MẪU. */
export const WorkflowDetailView = ({ id }: { id: string }) => {
  const t = useTranslations("approvalWorkflows");
  const tNav = useTranslations("nav");
  const query = useQuery(workflowQueries.detail(id));
  const [params, setParams] = useQueryStates(
    { step: parseAsString.withDefault("") },
    { history: "replace", clearOnDefault: true },
  );
  const process = query.data;
  let selected: WorkflowStepKey | undefined;
  if (process) selected = isStepKey(params.step) ? params.step : currentStep(process);

  return (
    <SettingsSectionPage
      subtitle={process ? `${process.code} · ${process.customerName}` : undefined}
      breadcrumb={[
        { label: tNav("workflows"), href: PATHS.APPROVAL_WORKFLOWS.ROOT },
        { label: process?.code ?? id },
      ]}
    >
      {query.isLoading && <PageLoading variant="table" />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {process && selected && (
        <div className="space-y-5">
          <section
            data-mock
            className="border-warning/90 bg-warning-soft/25 space-y-5 rounded-2xl border border-dashed p-6"
          >
            <div className="flex flex-wrap items-center gap-5">
              <ProgressRing
                size={72}
                strokeWidth={6}
                percent={(doneCount(process) / STEP_KEYS.length) * 100}
                label={t("progress", { done: doneCount(process), total: STEP_KEYS.length })}
              />
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="text-foreground text-xl leading-snug font-bold">{process.title}</h2>
                <p className="text-muted-foreground inline-flex items-center gap-1.5 text-sm">
                  <Building2 className="size-4 shrink-0" />
                  {process.customerName}
                </p>
              </div>
              <div className="w-full space-y-2 sm:w-72">
                <p className="text-foreground text-right text-2xl font-extrabold tabular-nums">
                  {formatVndCurrency(quotationTotal(process.quotation.items))}
                </p>
                <CostBar items={process.quotation.items} className="h-2.5" />
              </div>
            </div>
            <WorkflowJourney
              process={process}
              selected={selected}
              onSelect={(step) => void setParams({ step })}
            />
          </section>

          <StepEditor key={`${process.id}-${selected}`} step={selected} process={process} />
        </div>
      )}
    </SettingsSectionPage>
  );
};
