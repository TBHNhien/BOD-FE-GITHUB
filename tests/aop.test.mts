import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeMonth, summarizePlan } from "../src/features/aop/utils/aop.utils.ts";
import { aopPlanSchema } from "../src/features/aop/schemas/aop.schema.ts";

const blankPlan = () => ({
  year: 2027 as const,
  company: "mebisoft" as const,
  updatedAt: null,
  months: Array.from({ length: 12 }, (_, index) => ({
    month: index + 1,
    expenses: { salary: "", operations: "" },
    revenues: [] as { id: string; priceId: string; quantity: number; unitPrice: string }[],
    note: "",
  })),
});

test("AOP distinguishes unknown expenses from explicitly entered zero", () => {
  const plan = blankPlan();
  assert.equal(summarizeMonth(plan.months[0]).entered, false);
  assert.equal(summarizeMonth(plan.months[0]).costEntered, false);
  plan.months[0].expenses.salary = "0";
  assert.equal(summarizeMonth(plan.months[0]).entered, true);
  assert.equal(summarizeMonth(plan.months[0]).costEntered, true);
  assert.equal(summarizeMonth(plan.months[0]).revenueEntered, false);
  assert.equal(summarizePlan(plan).cost, 0);
  assert.ok(summarizePlan(plan).categories.every((item) => item.percentage === 0));
});

test("AOP aggregates snapshot prices and expense shares across months", () => {
  const plan = blankPlan();
  plan.months[0].expenses.salary = "920000000";
  plan.months[0].expenses.operations = "290000000";
  plan.months[0].revenues.push({ id: "r1", priceId: "p1", quantity: 3, unitPrice: "450000000" });
  plan.months[1].expenses.salary = "100000000";
  const result = summarizePlan(plan);
  assert.equal(result.revenue, 1_350_000_000);
  assert.equal(result.cost, 1_310_000_000);
  assert.equal(result.balance, 40_000_000);
  assert.equal(result.categories[0].value, 1_020_000_000);
  assert.ok(
    Math.abs(result.categories.reduce((sum, category) => sum + category.percentage, 0) - 100) <
      1e-9,
  );
});

test("AOP rejects negative, fractional or oversized money while preserving blanks", () => {
  const plan = blankPlan();
  assert.equal(aopPlanSchema.safeParse(plan).success, true);
  for (const value of ["-1", "1.5", "1e9", "1000000000001", "NaN"]) {
    plan.months[0].expenses.salary = value;
    assert.equal(aopPlanSchema.safeParse(plan).success, false, value);
  }
  plan.months[0].expenses.salary = "0";
  assert.equal(aopPlanSchema.safeParse(plan).success, true);
});

test("AOP accepts only Mebisoft plans and its cost categories", () => {
  const plan = blankPlan();
  assert.equal(aopPlanSchema.safeParse({ ...plan, company: "mebieco" }).success, false);
  assert.equal(
    aopPlanSchema.safeParse({
      ...plan,
      months: plan.months.map((month) => ({
        ...month,
        expenses: { ...month.expenses, equipment: "0" },
      })),
    }).success,
    false,
  );
});

test("AOP rejects revenue line totals outside the supported money range", () => {
  const plan = blankPlan();
  plan.months[0].revenues.push({
    id: "r1",
    priceId: "p1",
    quantity: 1_000_000,
    unitPrice: "1000000000000",
  });
  assert.equal(aopPlanSchema.safeParse(plan).success, false);
});

test("monthly AOP totals and expense shares use only the selected month", () => {
  const plan = blankPlan();
  plan.months[0].expenses.salary = "600000000";
  plan.months[0].expenses.operations = "400000000";
  plan.months[0].revenues.push({ id: "r1", priceId: "p1", quantity: 3, unitPrice: "450000000" });
  plan.months[1].expenses.salary = "900000000";
  const result = summarizePlan(plan, 1);
  assert.equal(result.cost, 1000000000);
  assert.equal(result.revenue, 1350000000);
  assert.equal(result.balance, 350000000);
  assert.equal(result.categories[0].percentage, 60);
  assert.equal(result.categories[1].percentage, 40);
  assert.equal(result.months.length, 1);
  assert.equal(summarizePlan(plan).cost, 1900000000);
});

test("unentered monthly view has zero totals without creating entered data", () => {
  const result = summarizePlan(blankPlan(), 12);
  assert.equal(result.cost, 0);
  assert.equal(result.revenue, 0);
  assert.equal(result.months[0].entered, false);
  assert.ok(result.categories.every((item) => item.percentage === 0));
});

test("monthly insight preserves explicit zeros and ignores missing categories", () => {
  const plan = blankPlan();
  const month = plan.months[0];
  month.expenses.salary = "0";
  const detail = summarizeMonth(month);
  assert.equal(detail.complete, false);
  assert.equal(detail.categories.find((item) => item.key === "salary")?.entered, true);
  assert.equal(detail.categories.find((item) => item.key === "infrastructure")?.entered, false);
  assert.equal(detail.largestCost, null);
});

test("largest monthly expense follows category order for ties and stays within the month", () => {
  const plan = blankPlan();
  plan.months[0].expenses.salary = "100";
  plan.months[0].expenses.operations = "100";
  plan.months[1].expenses.salary = "999";
  const detail = summarizeMonth(plan.months[0]);
  assert.equal(detail.largestCost?.key, "salary");
  assert.equal(detail.largestCost?.value, 100);
  assert.equal(detail.complete, false);
});

test("a zero revenue line and explicit zero expense allow a zero monthly balance", () => {
  const plan = blankPlan();
  plan.months[0].expenses.salary = "0";
  plan.months[0].revenues.push({ id: "zero", priceId: "p1", quantity: 0, unitPrice: "100" });
  const detail = summarizeMonth(plan.months[0]);
  assert.equal(detail.complete, true);
  assert.equal(detail.balance, 0);
});
