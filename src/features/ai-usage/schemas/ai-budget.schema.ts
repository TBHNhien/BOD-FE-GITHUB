import type { Path } from "react-hook-form";
import { z } from "zod";
import { AI_OVER_BUDGET_ACTIONS } from "../constants/ai-usage.constants";
import type { AiProductBudgetPayload, AiProductUsageRow } from "../types/ai-usage.type";

const MAX_BUDGET_USD = 1_000_000;

export const aiProductBudgetSchema = z.object({
  monthlyBudget: z
    .number({ error: "validation.aiUsage.enterTheMonthlyBudget" })
    .positive("validation.aiUsage.monthlyBudgetMustBeGreaterThan02")
    .max(MAX_BUDGET_USD, "validation.aiUsage.monthlyBudgetMustBeAtMost1"),
  overBudgetAction: z.enum(AI_OVER_BUDGET_ACTIONS, {
    error: "validation.aiUsage.selectAnOverBudgetAction",
  }),
});

export type AiProductBudgetFormValues = z.infer<typeof aiProductBudgetSchema>;

export const AI_PRODUCT_BUDGET_FIELD_MAP: Record<string, Path<AiProductBudgetFormValues>> = {
  MonthlyBudget: "monthlyBudget",
  OverBudgetAction: "overBudgetAction",
};

export const toAiProductBudgetFormValues = (row: AiProductUsageRow): AiProductBudgetFormValues => ({
  monthlyBudget: row.monthlyBudget ?? 0,
  overBudgetAction: row.overBudgetAction,
});

export const toAiProductBudgetPayload = (
  values: AiProductBudgetFormValues,
): AiProductBudgetPayload => ({
  monthlyBudget: Math.round(values.monthlyBudget),
  overBudgetAction: values.overBudgetAction,
});
