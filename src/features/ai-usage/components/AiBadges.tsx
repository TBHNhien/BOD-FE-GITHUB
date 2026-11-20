"use client";

import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { AI_BUDGET_STATUS_TONE, AI_STAGE_COLOR_CLASS } from "../constants/ai-usage.constants";
import type { AiBudgetStatus, AiCustomerStage } from "../types/ai-usage.type";

export const BudgetStatusBadge = ({ status }: { status: AiBudgetStatus }) => {
  const t = useTranslations("ai.budgetStatus");
  return (
    <StatusBadge tone={AI_BUDGET_STATUS_TONE[status]} className="whitespace-nowrap">
      {t(status)}
    </StatusBadge>
  );
};

export const StageBadge = ({ stage }: { stage: AiCustomerStage }) => {
  const t = useTranslations("ai.stages");
  return (
    <StatusBadge tone="neutral" className="whitespace-nowrap">
      <span className={cn("size-2 rounded-full", AI_STAGE_COLOR_CLASS[stage])} />
      {t(stage)}
    </StatusBadge>
  );
};

/** Ô màu chú giải cho giai đoạn khách hàng. */
export const StageDot = ({ stage }: { stage: AiCustomerStage }) => (
  <span className={cn("size-2.5 shrink-0 rounded-xs", AI_STAGE_COLOR_CLASS[stage])} />
);
