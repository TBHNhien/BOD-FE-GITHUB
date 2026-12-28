import type { AopCategoryKey, AopMonth, AopPlan } from "../types/aop.type";
export const AOP_CATEGORIES: readonly AopCategoryKey[] = [
  "salary",
  "operations",
  "infrastructure",
  "commission",
  "other",
];
export const aopCategories = (): readonly AopCategoryKey[] => AOP_CATEGORIES;
// Preview for the current mock adapter; BE must supply the same period aggregates once integrated.
export const summarizeMonth = (month: AopMonth) => {
  const cost = Object.values(month.expenses).reduce((sum, value) => sum + Number(value || 0), 0);
  const revenue = month.revenues.reduce(
    (sum, row) => sum + row.quantity * Number(row.unitPrice || 0),
    0,
  );
  const costEntered = Object.values(month.expenses).some((value) => value !== "");
  const revenueEntered = month.revenues.length > 0;
  const categories = AOP_CATEGORIES.map((key) => ({
    key,
    value: Number(month.expenses[key] || 0),
    entered: month.expenses[key] !== undefined && month.expenses[key] !== "",
  }));
  const largestCost = categories.reduce<(typeof categories)[number] | null>(
    (largest, item) => (item.entered && item.value > (largest?.value ?? 0) ? item : largest),
    null,
  );
  return {
    categories,
    largestCost,
    complete: costEntered && revenueEntered,
    cost,
    revenue,
    balance: revenue - cost,
    entered: costEntered || revenueEntered,
    costEntered,
    revenueEntered,
  };
};
export const summarizePlan = (plan: AopPlan, month?: number) => {
  const selected =
    month === undefined ? plan.months : plan.months.filter((item) => item.month === month);
  const months = selected.map(summarizeMonth);
  const cost = months.reduce((sum, item) => sum + item.cost, 0);
  const revenue = months.reduce((sum, item) => sum + item.revenue, 0);
  const categories = AOP_CATEGORIES.map((key) => {
    const value = selected.reduce((sum, item) => sum + Number(item.expenses[key] || 0), 0);
    return { key, value, percentage: cost > 0 ? (value / cost) * 100 : 0 };
  });
  return { months, cost, revenue, balance: revenue - cost, categories };
};
