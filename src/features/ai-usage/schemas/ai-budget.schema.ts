import type { Path } from "react-hook-form";
import { z } from "zod";
import { AI_OVER_BUDGET_ACTIONS } from "../constants/ai-usage.constants";
import type { AiProductBudgetPayload, AiProductUsageRow } from "../types/ai-usage.type";

const MAX_BUDGET_USD = 1_000_000;

export const aiProductBudgetSchema = z.object({
  monthlyBudget: z
    .number({ error: "Vui lòng nhập ngân sách tháng." })
    .positive("Ngân sách tháng phải lớn hơn 0.")
    .max(MAX_BUDGET_USD, "Ngân sách tháng tối đa 1.000.000 USD."),
  overBudgetAction: z.enum(AI_OVER_BUDGET_ACTIONS, {
    error: "Vui lòng chọn hành động khi vượt ngân sách.",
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
