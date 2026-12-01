"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, CheckCircle2, FileSignature, HandCoins, Plus, Workflow } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  KpiTile,
  RowActionsMenu,
  SettingsSectionPage,
  TableSkeleton,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { CostBar } from "../components/CostBar";
import { PipelineSummary } from "../components/PipelineSummary";
import { ProgressRing } from "../components/ProgressRing";
import { StepStrip, STEP_ICONS } from "../components/WorkflowStepper";
import { WorkflowCreateDrawer } from "../components/WorkflowCreateDrawer";
import { isStepKey, STEP_KEYS } from "../constants/workflow.constants";
import { workflowKeys, workflowQueries } from "../queries/workflow.queries";
import { deleteWorkflow } from "../services/workflow.service";
import type { WorkflowProcess } from "../types/workflow.type";
import { currentStep, doneCount, quotationTotal } from "../utils/workflow.utils";

/** 6.4 Workflow & Phê duyệt — tổng quan phễu + danh sách quy trình (mỗi quy trình = 1 hồ sơ khách hàng qua 5 bước). Dữ liệu MẪU. */
export const WorkflowListView = () => {
  const t = useTranslations("approvalWorkflows");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const [params, setParams] = useQueryStates(
    { step: parseAsString.withDefault("") },
    { history: "replace", clearOnDefault: true },
  );
  const [createOpen, setCreateOpen] = useState(false);

  const query = useQuery(workflowQueries.list());
  const all = query.data?.items ?? [];
  const items = isStepKey(params.step) ? all.filter((p) => currentStep(p) === params.step) : all;

  const running = all.filter((p) => doneCount(p) < STEP_KEYS.length).length;
  const awaitingApproval = all.filter(
    (p) => p.stepStatus.CONTRACT !== "done" && p.contract.approvalStatus === "pending",
  ).length;
  const completed = all.length - running;
  const totalValue = all.reduce((sum, p) => sum + quotationTotal(p.quotation.items), 0);

  // shortcut: BE chưa có policy Workflow — tạm gate theo Role.Update / Role.Delete.
  const canUpdate = can("Role.Update");
  const canDelete = can("Role.Delete");

  const requestDelete = (process: WorkflowProcess) =>
    confirmDestructive({
      title: t("deleteTitle", { name: process.title }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteWorkflow(process.id);
        if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
          await queryClient.invalidateQueries({ queryKey: workflowKeys.all });
        }
      },
    });

  const createButton = (
    <Can policy="Role.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={() => setCreateOpen(true)}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  return (
    <SettingsSectionPage subtitle={t("subtitle")} actions={createButton}>
      <div className="space-y-5">
        {all.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <KpiTile
                mock
                icon={<Workflow className="size-5" />}
                label={t("kpi.running")}
                value={String(running)}
              />
              <KpiTile
                mock
                accent="warning"
                icon={<FileSignature className="size-5" />}
                label={t("kpi.awaitingApproval")}
                value={String(awaitingApproval)}
              />
              <KpiTile
                mock
                icon={<CheckCircle2 className="size-5" />}
                label={t("kpi.completed")}
                value={String(completed)}
              />
              <KpiTile
                mock
                icon={<HandCoins className="size-5" />}
                label={t("kpi.totalValue")}
                value={formatVndCurrency(totalValue)}
              />
            </div>
            <PipelineSummary
              processes={all}
              selected={params.step}
              onSelect={(step) => void setParams({ step })}
            />
          </>
        )}

        <DataListView
          loading={query.isLoading}
          error={query.error}
          isEmpty={items.length === 0}
          onRetry={() => void query.refetch()}
          loadingFallback={<TableSkeleton rows={6} />}
          emptyAction={createButton}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {items.map((process) => {
              const open = () => router.push(PATHS.APPROVAL_WORKFLOWS.DETAIL(process.id));
              const step = currentStep(process);
              const StepIcon = STEP_ICONS[step];
              const done = doneCount(process);
              return (
                <div
                  key={process.id}
                  role="button"
                  tabIndex={0}
                  data-mock
                  onClick={open}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      open();
                    }
                  }}
                  className="border-warning/90 bg-warning-soft/25 hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-4 rounded-2xl border border-dashed p-5 shadow-2xs transition-colors outline-none"
                >
                  <div className="flex items-start gap-4">
                    <ProgressRing
                      percent={(done / STEP_KEYS.length) * 100}
                      label={t("progress", { done, total: STEP_KEYS.length })}
                    >
                      <span>
                        {done}
                        <span className="text-muted-foreground font-medium">
                          /{STEP_KEYS.length}
                        </span>
                      </span>
                    </ProgressRing>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-muted-foreground text-xs font-semibold">{process.code}</p>
                      <h3 className="text-foreground text-base leading-snug font-bold">
                        {process.title}
                      </h3>
                      <p className="text-muted-foreground inline-flex items-center gap-1.5 text-sm">
                        <Building2 className="size-3.5 shrink-0" />
                        {process.customerName}
                      </p>
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                      <RowActionsMenu
                        readOnly={!canUpdate}
                        onEdit={open}
                        onDelete={canDelete ? () => requestDelete(process) : undefined}
                      />
                    </div>
                  </div>

                  <StepStrip process={process} />

                  <div className="border-border mt-auto space-y-2 border-t pt-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="bg-brand-soft text-primary inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold">
                        <StepIcon className="size-3.5" />
                        {t(`steps.${step}.title`)}
                      </span>
                      <span className="text-foreground text-sm font-bold tabular-nums">
                        {formatVndCurrency(quotationTotal(process.quotation.items))}
                      </span>
                    </div>
                    <CostBar items={process.quotation.items} />
                  </div>
                </div>
              );
            })}
          </div>
        </DataListView>
      </div>

      <WorkflowCreateDrawer open={createOpen} onOpenChange={setCreateOpen} />
    </SettingsSectionPage>
  );
};
