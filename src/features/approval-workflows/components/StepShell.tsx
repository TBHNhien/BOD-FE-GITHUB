"use client";

import type { ReactNode } from "react";
import { CheckCircle2, RotateCcw, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, StatusBadge, type StatusTone } from "@/shared/components";
import type { StepStatus, WorkflowStepKey } from "../types/workflow.type";
import { STEP_ICONS } from "./WorkflowStepper";

const STATUS_TONE: Record<StepStatus, StatusTone> = {
  pending: "neutral",
  in_progress: "info",
  done: "success",
};

interface StepShellProps {
  stepKey: WorkflowStepKey;
  status: StepStatus;
  formId: string;
  canEdit: boolean;
  isPending: boolean;
  canReopen: boolean;
  onSaveAndComplete: () => void;
  onReopen: () => void;
  children: ReactNode;
}

/** Khung chung của một bước: tiêu đề + trạng thái, vùng form, nút Lưu / Hoàn thành / Mở lại. */
export const StepShell = ({
  stepKey,
  status,
  formId,
  canEdit,
  isPending,
  canReopen,
  onSaveAndComplete,
  onReopen,
  children,
}: StepShellProps) => {
  const t = useTranslations("approvalWorkflows");
  const StepIcon = STEP_ICONS[stepKey];

  return (
    <section className="border-border bg-card space-y-5 rounded-2xl border p-6 shadow-2xs">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="bg-brand-soft text-primary flex size-10 items-center justify-center rounded-full">
            <StepIcon className="size-5" />
          </span>
          <h2 className="text-foreground text-lg font-bold">{t(`steps.${stepKey}.title`)}</h2>
        </div>
        <StatusBadge tone={STATUS_TONE[status]} dot>
          {t(`stepStatus.${status}`)}
        </StatusBadge>
      </header>

      {children}

      {canEdit && (
        <footer className="border-border flex flex-wrap items-center gap-3 border-t pt-4">
          <AppButton
            type="submit"
            form={formId}
            loading={isPending}
            leftIcon={<Save className="size-4" />}
          >
            {t("saveStep")}
          </AppButton>
          {status !== "done" && (
            <AppButton
              type="button"
              variant="outline"
              disabled={isPending}
              leftIcon={<CheckCircle2 className="text-success size-4" />}
              onClick={onSaveAndComplete}
            >
              {t("completeStep")}
            </AppButton>
          )}
          {status === "done" && canReopen && (
            <AppButton
              type="button"
              variant="outline"
              disabled={isPending}
              leftIcon={<RotateCcw className="size-4" />}
              onClick={onReopen}
            >
              {t("reopenStep")}
            </AppButton>
          )}
        </footer>
      )}
    </section>
  );
};
