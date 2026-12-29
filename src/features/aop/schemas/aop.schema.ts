import { z } from "zod";

const money = z
  .string()
  .refine(
    (value) =>
      value === "" ||
      (/^\d+$/.test(value) &&
        Number.isSafeInteger(Number(value)) &&
        Number(value) <= 1_000_000_000_000),
    "validation.aop.amountMustBeAWholeNumberFrom",
  );
export const aopRevenueSchema = z.object({
  project: money,
  mebios: money,
  dx: money,
});
export const aopPlanSchema = z.object({
  year: z.number().int().min(2020).max(2100),
  version: z.string().nullable().optional(),
  company: z.literal("mebisoft"),
  updatedAt: z.iso.datetime().nullable(),
  months: z
    .array(
      z.object({
        month: z.number().int().min(1).max(12),
        expenses: z.record(z.string(), money),
        revenues: aopRevenueSchema,
        note: z.string().max(2000),
      }),
    )
    .length(12)
    .refine(
      (months) => new Set(months.map((month) => month.month)).size === 12,
      "validation.aop.thePlanMustHave12DifferentMonths",
    ),
});
export type AopPlan = z.infer<typeof aopPlanSchema>;
export type AopMonth = AopPlan["months"][number];
