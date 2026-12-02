"use client";

import {
  Check,
  FileSignature,
  FileText,
  HandCoins,
  Inbox,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { STEP_KEYS } from "../constants/workflow.constants";
import type { StepStatus, WorkflowProcess, WorkflowStepKey } from "../types/workflow.type";

export const STEP_ICONS: Record<WorkflowStepKey, LucideIcon> = {
  PROPOSAL: Inbox,
  DOCUMENTS: FileText,
  QUOTATION: HandCoins,
  CONTRACT: FileSignature,
  DEPLOYMENT: Rocket,
};

const CIRCLE_TONE: Record<StepStatus, string> = {
  done: "border-success bg-success text-white",
  in_progress: "border-primary bg-brand-soft text-primary",
  pending: "border-border bg-card text-muted-foreground",
};

/** Dải icon 5 bước gọn cho thẻ danh sách: icon tròn nối nhau, xanh = xong, viền cam/xanh = đang xử lý. */
export const StepStrip = ({ process }: { process: WorkflowProcess }) => {
  const t = useTranslations("approvalWorkflows");

  return (
    <ol className="flex items-center">
      {STEP_KEYS.map((key, index) => {
        const status = process.stepStatus[key];
        const Icon = STEP_ICONS[key];
        return (
          <li key={key} className="flex items-center">
            {index > 0 && (
              <span
                aria-hidden
                className={cn(
                  "h-0.5 w-4 sm:w-6",
                  process.stepStatus[STEP_KEYS[index - 1]] === "done" ? "bg-success" : "bg-border",
                )}
              />
            )}
            <span
              title={t(`steps.${key}.title`)}
              className={cn(
                "relative flex size-8 items-center justify-center rounded-full border-2",
                CIRCLE_TONE[status],
              )}
            >
              {status === "done" ? <Check className="size-4" /> : <Icon className="size-4" />}
              <span className="sr-only">
                {t(`steps.${key}.title`)} — {t(`stepStatus.${status}`)}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
};
