import type { AopPlan } from "../types/aop.type";
import type { AopPlanResponse, SaveAopPlanPayload } from "../types/aop-api.type";

export const fromApiPlan = (plan: AopPlanResponse): AopPlan => ({
  year: plan.year,
  company: "mebisoft",
  version: plan.version,
  updatedAt: plan.updatedAt,
  months: plan.months
    .toSorted((a, b) => a.month - b.month)
    .map((month) => ({
      month: month.month,
      note: month.note ?? "",
      revenues: {
        project: month.revenues.find((item) => item.sourceCode === "project")?.amountVnd ?? "",
        mebios: month.revenues.find((item) => item.sourceCode === "saas")?.amountVnd ?? "",
        dx:
          month.revenues.find((item) => item.sourceCode === "digital_transformation")?.amountVnd ??
          "",
      },
      expenses: Object.fromEntries(
        month.expenses.map((item) => [String(item.categoryId), item.amountVnd ?? ""]),
      ),
    })),
});
export const toApiPlan = (plan: AopPlan): SaveAopPlanPayload => ({
  expectedVersion: plan.version ?? null,
  months: plan.months.map((month) => ({
    month: month.month,
    note: month.note,
    revenues: [
      { sourceCode: "project", amountVnd: month.revenues.project || null },
      { sourceCode: "saas", amountVnd: month.revenues.mebios || null },
      { sourceCode: "digital_transformation", amountVnd: month.revenues.dx || null },
    ],
    expenses: Object.entries(month.expenses).map(([categoryId, value]) => ({
      categoryId: Number(categoryId),
      amountVnd: value || null,
    })),
  })),
});

/** Map .NET array paths to RHF keys from the exact submitted payload order. */
export const aopValidationField = (field: string, payload: SaveAopPlanPayload): string => {
  const normalized = field.replace(/\[(\d+)\]/g, ".$1").replace(/^\$\./, "");
  const match = /^months\.(\d+)\.(revenues|expenses)\.(\d+)\.amountVnd$/i.exec(normalized);
  if (!match) return normalized.replace(/^[A-Z]/, (letter) => letter.toLowerCase());
  const monthIndex = Number(match[1]);
  const itemIndex = Number(match[3]);
  const month = payload.months[monthIndex];
  if (!month) return normalized;
  if (match[2].toLowerCase() === "expenses") {
    const category = month.expenses[itemIndex];
    return category ? `months.${monthIndex}.expenses.${category.categoryId}` : normalized;
  }
  const source = month.revenues[itemIndex]?.sourceCode;
  const keys = { project: "project", saas: "mebios", digital_transformation: "dx" } as const;
  return source ? `months.${monthIndex}.revenues.${keys[source]}` : normalized;
};
