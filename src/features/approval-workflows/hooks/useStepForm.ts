"use client";

import { useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { handleApiResponse } from "@/shared/api/handle-api";
import { toast } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { STEP_KEYS } from "../constants/workflow.constants";
import { workflowKeys } from "../queries/workflow.queries";
import { updateWorkflow } from "../services/workflow.service";
import type {
  StepStatus,
  WorkflowPatch,
  WorkflowProcess,
  WorkflowStepKey,
} from "../types/workflow.type";
import { canReopenStep, completionBlocker } from "../utils/workflow.utils";

interface UseStepFormOptions<TValues extends FieldValues> {
  process: WorkflowProcess;
  stepKey: WorkflowStepKey;
  form: UseFormReturn<TValues>;
  /** Giá trị form → phần dữ liệu của bước (VD `{ proposal: values }`). */
  toPatch: (values: TValues) => WorkflowPatch;
}

/** Lưu / hoàn thành / mở lại một bước. Hoàn thành = lưu form rồi chuyển bước kế sang "đang xử lý". */
export const useStepForm = <TValues extends FieldValues>({
  process,
  stepKey,
  form,
  toPatch,
}: UseStepFormOptions<TValues>) => {
  const t = useTranslations("approvalWorkflows");
  const queryClient = useQueryClient();
  const completeRef = useRef(false);
  const refresh = () => queryClient.invalidateQueries({ queryKey: workflowKeys.all });

  const statusPatch = (target: StepStatus): WorkflowPatch => {
    const stepStatus = { ...process.stepStatus, [stepKey]: target };
    const next = STEP_KEYS[STEP_KEYS.indexOf(stepKey) + 1];
    if (target === "done" && next && stepStatus[next] === "pending")
      stepStatus[next] = "in_progress";
    return { stepStatus };
  };

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values: TValues) => {
      const complete = completeRef.current;
      completeRef.current = false;
      const current = process.stepStatus[stepKey];
      let target: StepStatus = current === "pending" ? "in_progress" : current;
      if (complete) target = "done";
      return updateWorkflow(process.id, { ...toPatch(values), ...statusPatch(target) });
    },
    successMessage: t("savedSuccess"),
    onSuccess: () => void refresh(),
  });

  const save = () => {
    completeRef.current = false;
    submitForm();
  };

  const saveAndComplete = () => {
    const blocker = completionBlocker({ ...process, ...toPatch(form.getValues()) }, stepKey);
    if (blocker) {
      toast.error(t(`blockers.${blocker}`));
      return;
    }
    completeRef.current = true;
    submitForm();
  };

  const reopen = async () => {
    const res = await updateWorkflow(process.id, statusPatch("in_progress"));
    if (handleApiResponse(res, { successMessage: t("reopenedSuccess") })) await refresh();
  };

  return { save, saveAndComplete, reopen, isPending, canReopen: canReopenStep(process, stepKey) };
};
