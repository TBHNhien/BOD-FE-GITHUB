import type { AopMonth } from "../types/aop.type";
export const AOP_REVENUE_AREAS = ["project", "mebios", "dx"] as const;
/** Live form preview only. Published reports always use BE summary/percentages. */
export const summarizeMonth = (month: AopMonth) => {
  const cost = Object.values(month.expenses).reduce((sum, value) => sum + Number(value || 0), 0);
  const revenue = Object.values(month.revenues).reduce((sum, value) => sum + Number(value || 0), 0);
  return { cost, revenue, balance: revenue - cost };
};
