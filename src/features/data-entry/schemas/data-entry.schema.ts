import type { Path } from "react-hook-form";
import { z } from "zod";
import {
  CLOSING_STATUSES,
  PAYMENT_MILESTONE_STATUSES,
  SAAS_SUBSCRIPTION_STATUSES,
} from "../constants/data-entry.constants";
import { HR_WORKFORCE_KEYS } from "../constants/data-entry.constants";
import type {
  HrWorkforceKey,
  AccountingMonthRecord,
  AccountingMonthUpsertPayload,
  FinanceMonthData,
  FinanceMonthUpsertPayload,
  HrMonthData,
  HrMonthUpsertPayload,
  PaymentMilestoneRecord,
  PaymentMilestoneUpsertPayload,
  PlannedExpenseRecord,
  PlannedExpenseUpsertPayload,
  SaasCostsMonthRecord,
  SaasCostsMonthUpsertPayload,
  SaasSubscriptionRecord,
  SaasSubscriptionUpsertPayload,
} from "../types/data-entry.type";
import {
  canonicalToNullableNumber,
  nullableNumberToCanonical,
  toMonthEndDate,
  toPeriodStart,
} from "../utils/data-entry.utils";

const NON_NEGATIVE_MONEY_REGEX = /^\d{1,17}(\.\d{1,2})?$/;
const NON_NEGATIVE_DECIMAL_REGEX = /^\d{1,10}(\.\d{1,2})?$/;
const NON_NEGATIVE_INT_REGEX = /^\d{1,7}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const optionalMoneyString = z
  .string()
  .trim()
  .refine((v) => v === "" || NON_NEGATIVE_MONEY_REGEX.test(v), "Số tiền phải từ 0 trở lên.");

// Vốn chủ sở hữu có thể âm khi lỗ lũy kế vượt vốn góp (BE MonthlyMetricCatalog cho phép -MaxMoney).
const SIGNED_MONEY_REGEX = /^-?\d{1,17}(\.\d{1,2})?$/;
const optionalSignedMoneyString = z
  .string()
  .trim()
  .refine((v) => v === "" || SIGNED_MONEY_REGEX.test(v), "Số tiền không hợp lệ.");

const optionalNotesString = z.string().trim().max(2000, "Ghi chú tối đa 2.000 ký tự.");

/* ── 1. Tài chính ── */

export const financeFormSchema = z
  .object({
    revProject: optionalMoneyString,
    revSaas: optionalMoneyString,
    revService: optionalMoneyString,
    revTraining: optionalMoneyString,
    revOther: optionalMoneyString,
    cogsProject: optionalMoneyString,
    cogsSaas: optionalMoneyString,
    cogsService: optionalMoneyString,
    cogsOther: optionalMoneyString,
    taxAmount: optionalMoneyString,
    notes: optionalNotesString,
  })
  // BE bắt buộc giải trình khi có Doanh thu khác.
  .refine((data) => !(Number(data.revOther || 0) > 0) || data.notes.length > 0, {
    message: "Vui lòng ghi chú nguồn của Doanh thu khác.",
    path: ["notes"],
  });

export type FinanceFormValues = z.infer<typeof financeFormSchema>;

export const EMPTY_FINANCE_FORM: FinanceFormValues = {
  revProject: "",
  revSaas: "",
  revService: "",
  revTraining: "",
  revOther: "",
  cogsProject: "",
  cogsSaas: "",
  cogsService: "",
  cogsOther: "",
  taxAmount: "",
  notes: "",
};

/** Lỗi BE của section FINANCE → ô trên form. */
export const FINANCE_FORM_FIELD_MAP: Record<string, Path<FinanceFormValues>> = {
  Notes: "notes",
  notes: "notes",
  revenueTraining: "revTraining",
  "values.revenueTraining": "revTraining",
  revenueOther: "revOther",
  "values.revenueOther": "revOther",
  taxAmount: "taxAmount",
  "values.taxAmount": "taxAmount",
};

export const toFinanceFormValues = (record: FinanceMonthData): FinanceFormValues => ({
  revProject: nullableNumberToCanonical(record.revenue.project),
  revSaas: nullableNumberToCanonical(record.revenue.saas),
  revService: nullableNumberToCanonical(record.revenue.service),
  revTraining: nullableNumberToCanonical(record.revenue.training),
  revOther: nullableNumberToCanonical(record.revenue.other),
  cogsProject: nullableNumberToCanonical(record.costOfGoods.project),
  cogsSaas: nullableNumberToCanonical(record.costOfGoods.saas),
  cogsService: nullableNumberToCanonical(record.costOfGoods.service),
  cogsOther: nullableNumberToCanonical(record.costOfGoods.other),
  taxAmount: nullableNumberToCanonical(record.taxAmount),
  notes: record.notes ?? "",
});

export const toFinanceUpsertPayload = (
  month: string,
  values: FinanceFormValues,
): FinanceMonthUpsertPayload => {
  const revenue = {
    project: canonicalToNullableNumber(values.revProject),
    saas: canonicalToNullableNumber(values.revSaas),
    service: canonicalToNullableNumber(values.revService),
    training: canonicalToNullableNumber(values.revTraining),
    other: canonicalToNullableNumber(values.revOther),
  };
  const costOfGoods = {
    project: canonicalToNullableNumber(values.cogsProject),
    saas: canonicalToNullableNumber(values.cogsSaas),
    service: canonicalToNullableNumber(values.cogsService),
    other: canonicalToNullableNumber(values.cogsOther),
  };
  const taxAmount = canonicalToNullableNumber(values.taxAmount);

  return {
    periodStart: toPeriodStart(month),
    revenue,
    costOfGoods,
    taxAmount,
    notes: values.notes.trim() || null,
    entries: [
      { entryType: "REVENUE", stream: "PROJECT", amount: revenue.project },
      { entryType: "REVENUE", stream: "SAAS", amount: revenue.saas },
      { entryType: "REVENUE", stream: "SERVICE", amount: revenue.service },
      { entryType: "REVENUE", stream: "TRAINING", amount: revenue.training },
      { entryType: "REVENUE", stream: "OTHER", amount: revenue.other },
      { entryType: "COST_OF_GOODS", stream: "PROJECT", amount: costOfGoods.project },
      { entryType: "COST_OF_GOODS", stream: "SAAS", amount: costOfGoods.saas },
      { entryType: "COST_OF_GOODS", stream: "SERVICE", amount: costOfGoods.service },
      { entryType: "COST_OF_GOODS", stream: "OTHER", amount: costOfGoods.other },
      { entryType: "TAX", stream: null, amount: taxAmount },
    ],
  };
};

/* ── 2. Kế toán ── */

export const accountingFormSchema = z.object({
  currentAssets: optionalMoneyString,
  nonCurrentAssets: optionalMoneyString,
  currentLiabilities: optionalMoneyString,
  longTermLiabilities: optionalMoneyString,
  equity: optionalSignedMoneyString,
  closingStatus: z.enum(CLOSING_STATUSES),
  bankBalance: optionalMoneyString,
  cashOnHand: optionalMoneyString,
  operatingReserveMonths: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || NON_NEGATIVE_DECIMAL_REGEX.test(v),
      "Số tháng dự phòng phải là số không âm.",
    ),
});

export type AccountingFormValues = z.infer<typeof accountingFormSchema>;

export const EMPTY_ACCOUNTING_FORM: AccountingFormValues = {
  currentAssets: "",
  nonCurrentAssets: "",
  currentLiabilities: "",
  longTermLiabilities: "",
  equity: "",
  closingStatus: "OPEN",
  bankBalance: "",
  cashOnHand: "",
  operatingReserveMonths: "",
};

export const toAccountingFormValues = (record: AccountingMonthRecord): AccountingFormValues => ({
  currentAssets: nullableNumberToCanonical(record.balanceSheet.currentAssets),
  nonCurrentAssets: nullableNumberToCanonical(record.balanceSheet.nonCurrentAssets),
  currentLiabilities: nullableNumberToCanonical(record.balanceSheet.currentLiabilities),
  longTermLiabilities: nullableNumberToCanonical(record.balanceSheet.longTermLiabilities),
  equity: nullableNumberToCanonical(record.balanceSheet.equity),
  closingStatus: record.balanceSheet.closingStatus,
  bankBalance: nullableNumberToCanonical(record.cashFund.bankBalance),
  cashOnHand: nullableNumberToCanonical(record.cashFund.cashOnHand),
  operatingReserveMonths: nullableNumberToCanonical(record.cashFund.operatingReserveMonths),
});

export const toAccountingUpsertPayload = (
  month: string,
  values: AccountingFormValues,
): AccountingMonthUpsertPayload => ({
  periodStart: toPeriodStart(month),
  asOfDate: toMonthEndDate(month),
  balanceSheet: {
    currentAssets: canonicalToNullableNumber(values.currentAssets),
    nonCurrentAssets: canonicalToNullableNumber(values.nonCurrentAssets),
    currentLiabilities: canonicalToNullableNumber(values.currentLiabilities),
    longTermLiabilities: canonicalToNullableNumber(values.longTermLiabilities),
    equity: canonicalToNullableNumber(values.equity),
    closingStatus: values.closingStatus,
  },
  cashFund: {
    bankBalance: canonicalToNullableNumber(values.bankBalance),
    cashOnHand: canonicalToNullableNumber(values.cashOnHand),
    operatingReserveMonths: canonicalToNullableNumber(values.operatingReserveMonths),
  },
});

/* ── 3. Dự chi ── */

export const plannedExpenseRowSchema = z.object({
  title: z.string().trim().min(1, "Vui lòng nhập nội dung dự chi.").max(255, "Tối đa 255 ký tự."),
  categoryId: z.string().min(1, "Vui lòng chọn nhóm chi."),
  dueDate: z
    .string()
    .trim()
    .refine((v) => ISO_DATE_REGEX.test(v), "Vui lòng chọn hạn chi hợp lệ."),
  amount: optionalMoneyString,
  notes: optionalNotesString,
});

export type PlannedExpenseFormValues = z.infer<typeof plannedExpenseRowSchema>;

export const toPlannedExpenseFormValues = (
  record: PlannedExpenseRecord | null,
  defaultDueDate: string,
): PlannedExpenseFormValues =>
  record
    ? {
        title: record.title,
        categoryId: String(record.categoryId),
        dueDate: record.dueDate,
        amount: nullableNumberToCanonical(record.amount),
        notes: record.notes ?? "",
      }
    : {
        title: "",
        categoryId: "",
        dueDate: defaultDueDate,
        amount: "",
        notes: "",
      };

export const toPlannedExpensePayload = (
  values: PlannedExpenseFormValues,
): PlannedExpenseUpsertPayload => ({
  title: values.title.trim(),
  categoryId: Number(values.categoryId),
  dueDate: values.dueDate,
  amount: canonicalToNullableNumber(values.amount),
  notes: values.notes.trim() || null,
});

/* ── 4. Thu tiền ── */

export const paymentMilestoneRowSchema = z
  .object({
    projectId: z.string(),
    projectName: z.string().trim().min(1, "Vui lòng chọn hoặc nhập tên dự án."),
    title: z.string().trim().min(1, "Vui lòng nhập tên đợt thu.").max(255, "Tối đa 255 ký tự."),
    dueDate: z
      .string()
      .trim()
      .refine((v) => ISO_DATE_REGEX.test(v), "Vui lòng chọn hạn thu hợp lệ."),
    amount: optionalMoneyString,
    status: z.enum(PAYMENT_MILESTONE_STATUSES),
    paidDate: z
      .string()
      .trim()
      .refine((v) => v === "" || ISO_DATE_REGEX.test(v), "Ngày thu không hợp lệ."),
    paidAmount: optionalMoneyString,
    notes: optionalNotesString,
  })
  .superRefine((v, ctx) => {
    if (v.status === "PAID" && !v.paidDate) {
      ctx.addIssue({
        code: "custom",
        path: ["paidDate"],
        message: "Đợt đã thu cần có ngày thu.",
      });
    }
  });

export type PaymentMilestoneFormValues = z.infer<typeof paymentMilestoneRowSchema>;

export const toPaymentMilestoneFormValues = (
  record: PaymentMilestoneRecord | null,
  defaultDueDate: string,
): PaymentMilestoneFormValues =>
  record
    ? {
        projectId: record.projectId ? String(record.projectId) : "",
        projectName: record.projectName,
        title: record.title,
        dueDate: record.dueDate,
        amount: nullableNumberToCanonical(record.amount),
        status: record.status,
        paidDate: record.paidDate ?? "",
        paidAmount: nullableNumberToCanonical(record.paidAmount),
        notes: record.notes ?? "",
      }
    : {
        projectId: "",
        projectName: "",
        title: "",
        dueDate: defaultDueDate,
        amount: "",
        status: "PLANNED",
        paidDate: "",
        paidAmount: "",
        notes: "",
      };

export const toPaymentMilestonePayload = (
  values: PaymentMilestoneFormValues,
): PaymentMilestoneUpsertPayload => ({
  projectId: values.projectId ? Number(values.projectId) : null,
  projectName: values.projectName.trim(),
  title: values.title.trim(),
  dueDate: values.dueDate,
  amount: canonicalToNullableNumber(values.amount),
  status: values.status,
  paidDate: values.paidDate.trim() || null,
  paidAmount: canonicalToNullableNumber(values.paidAmount),
  notes: values.notes.trim() || null,
});

/* ── 5. Nhân sự ── */

const workforceField = z
  .string()
  .trim()
  .refine((v) => v === "" || NON_NEGATIVE_INT_REGEX.test(v), "Giá trị phải là số nguyên từ 0.");

const workforceShape = Object.fromEntries(
  HR_WORKFORCE_KEYS.map((key) => [key, workforceField]),
) as Record<HrWorkforceKey, typeof workforceField>;

const EMPTY_WORKFORCE_FORM = Object.fromEntries(
  HR_WORKFORCE_KEYS.map((key) => [key, ""]),
) as Record<HrWorkforceKey, string>;

const HR_DEPARTMENT_FIELD_PREFIX = "u";

/** Tên ô nhập quân số của một đơn vị trong form Nhân sự (`departments.u{orgUnitId}`). */
export const toHrDepartmentField = (orgUnitId: number | string) =>
  `${HR_DEPARTMENT_FIELD_PREFIX}${orgUnitId}`;

export const hrFormSchema = z.object({
  ...workforceShape,
  existingHeadcount: workforceField,
  // Khoá `u{orgUnitId}` (có chữ đứng đầu để React Hook Form không hiểu nhầm thành chỉ số mảng).
  // Ô của đơn vị chưa từng nhập chưa có giá trị trong form (undefined) → coi như để trống.
  departments: z.record(z.string(), workforceField.optional()),
  headcount: z
    .string()
    .trim()
    .refine((v) => v === "" || NON_NEGATIVE_INT_REGEX.test(v), "Quân số phải là số nguyên từ 0."),
  baseSalary: optionalMoneyString,
  bonusAllowance: optionalMoneyString,
  insuranceWelfare: optionalMoneyString,
  trainingRecruiting: optionalMoneyString,
});

export type HrFormValues = z.infer<typeof hrFormSchema>;

export const EMPTY_HR_FORM: HrFormValues = {
  ...EMPTY_WORKFORCE_FORM,
  existingHeadcount: "",
  departments: {},
  headcount: "",
  baseSalary: "",
  bonusAllowance: "",
  insuranceWelfare: "",
  trainingRecruiting: "",
};

export const toHrFormValues = (record: HrMonthData): HrFormValues => ({
  ...(Object.fromEntries(
    HR_WORKFORCE_KEYS.map((key) => [key, nullableNumberToCanonical(record.metrics.workforce[key])]),
  ) as Record<HrWorkforceKey, string>),
  headcount: nullableNumberToCanonical(record.metrics.headcount),
  existingHeadcount: nullableNumberToCanonical(record.metrics.existingHeadcount),
  departments: Object.fromEntries(
    Object.entries(record.metrics.departments).map(([orgUnitId, value]) => [
      toHrDepartmentField(orgUnitId),
      nullableNumberToCanonical(value),
    ]),
  ),
  baseSalary: nullableNumberToCanonical(record.personnelCost.baseSalary),
  bonusAllowance: nullableNumberToCanonical(record.personnelCost.bonusAllowance),
  insuranceWelfare: nullableNumberToCanonical(record.personnelCost.insuranceWelfare),
  trainingRecruiting: nullableNumberToCanonical(record.personnelCost.trainingRecruiting),
});

export const toHrUpsertPayload = (month: string, values: HrFormValues): HrMonthUpsertPayload => ({
  periodStart: toPeriodStart(month),
  metrics: {
    headcount: canonicalToNullableNumber(values.headcount),
    existingHeadcount: canonicalToNullableNumber(values.existingHeadcount),
    departments: Object.fromEntries(
      Object.entries(values.departments).map(([field, value]) => [
        field.slice(HR_DEPARTMENT_FIELD_PREFIX.length),
        canonicalToNullableNumber(value ?? ""),
      ]),
    ),
    workforce: Object.fromEntries(
      HR_WORKFORCE_KEYS.map((key) => [key, canonicalToNullableNumber(values[key])]),
    ) as HrMonthUpsertPayload["metrics"]["workforce"],
  },
  personnelCost: {
    baseSalary: canonicalToNullableNumber(values.baseSalary),
    bonusAllowance: canonicalToNullableNumber(values.bonusAllowance),
    insuranceWelfare: canonicalToNullableNumber(values.insuranceWelfare),
    trainingRecruiting: canonicalToNullableNumber(values.trainingRecruiting),
  },
});

/* ── 6. SaaS — Thuê bao & Chi phí sản phẩm ── */

export const SAAS_CATEGORY_NONE = "__none__";
export const SAAS_PRODUCT_NONE = "__none__";
export const SAAS_PARTNER_NONE = "__none__";

export const saasSubscriptionRowSchema = z
  .object({
    partnerId: z.string(),
    saasCategoryId: z.string(),
    productId: z.string(),
    mrr: optionalMoneyString,
    startDate: z
      .string()
      .trim()
      .refine((v) => ISO_DATE_REGEX.test(v), "Vui lòng chọn ngày bắt đầu."),
    endDate: z
      .string()
      .trim()
      .refine((v) => v === "" || ISO_DATE_REGEX.test(v), "Ngày kết thúc không hợp lệ."),
    status: z.enum(SAAS_SUBSCRIPTION_STATUSES),
    renewedAt: z
      .string()
      .trim()
      .refine((v) => v === "" || ISO_DATE_REGEX.test(v), "Ngày gia hạn không hợp lệ."),
    notes: optionalNotesString,
  })
  .superRefine((v, ctx) => {
    if (!v.partnerId || v.partnerId === SAAS_PARTNER_NONE) {
      ctx.addIssue({
        code: "custom",
        path: ["partnerId"],
        message: "Vui lòng chọn khách hàng.",
      });
    }

    const hasCategory = Boolean(v.saasCategoryId && v.saasCategoryId !== SAAS_CATEGORY_NONE);
    const hasProduct = Boolean(v.productId && v.productId !== SAAS_PRODUCT_NONE);
    if (!hasCategory && !hasProduct) {
      ctx.addIssue({
        code: "custom",
        path: ["saasCategoryId"],
        message: "Chọn gói MebiOS hoặc sản phẩm (thuê bao custom).",
      });
      ctx.addIssue({
        code: "custom",
        path: ["productId"],
        message: "Chọn gói MebiOS hoặc sản phẩm (thuê bao custom).",
      });
    }

    if (v.endDate && v.startDate && v.endDate < v.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Ngày kết thúc không được trước ngày bắt đầu.",
      });
    }
  });

export type SaasSubscriptionFormValues = z.infer<typeof saasSubscriptionRowSchema>;

export const toSaasSubscriptionFormValues = (
  record: SaasSubscriptionRecord | null,
  defaultStartDate: string,
): SaasSubscriptionFormValues =>
  record
    ? {
        partnerId: record.partnerId ? String(record.partnerId) : SAAS_PARTNER_NONE,
        saasCategoryId: record.saasCategoryId ? String(record.saasCategoryId) : SAAS_CATEGORY_NONE,
        productId: record.productId ? String(record.productId) : SAAS_PRODUCT_NONE,
        mrr: nullableNumberToCanonical(record.mrr),
        startDate: record.startDate,
        endDate: record.endDate ?? "",
        status: record.status,
        renewedAt: record.renewedAt ?? "",
        notes: record.notes ?? "",
      }
    : {
        partnerId: SAAS_PARTNER_NONE,
        saasCategoryId: SAAS_CATEGORY_NONE,
        productId: SAAS_PRODUCT_NONE,
        mrr: "",
        startDate: defaultStartDate,
        endDate: "",
        status: "ACTIVE",
        renewedAt: "",
        notes: "",
      };

export const toSaasSubscriptionPayload = (
  values: SaasSubscriptionFormValues,
): SaasSubscriptionUpsertPayload => ({
  partnerId: Number(values.partnerId),
  saasCategoryId:
    values.saasCategoryId && values.saasCategoryId !== SAAS_CATEGORY_NONE
      ? Number(values.saasCategoryId)
      : null,
  productId:
    values.productId && values.productId !== SAAS_PRODUCT_NONE ? Number(values.productId) : null,
  mrr: canonicalToNullableNumber(values.mrr),
  startDate: values.startDate,
  endDate: values.endDate.trim() || null,
  status: values.status,
  renewedAt: values.renewedAt.trim() || null,
  notes: values.notes.trim() || null,
});

export const saasCostsFormSchema = z.object({
  infrastructure: optionalMoneyString,
  support: optionalMoneyString,
  rnd: optionalMoneyString,
  other: optionalMoneyString,
});

export type SaasCostsFormValues = z.infer<typeof saasCostsFormSchema>;

export const EMPTY_SAAS_COSTS_FORM: SaasCostsFormValues = {
  infrastructure: "",
  support: "",
  rnd: "",
  other: "",
};

export const toSaasCostsFormValues = (record: SaasCostsMonthRecord): SaasCostsFormValues => ({
  infrastructure: nullableNumberToCanonical(record.infrastructure),
  support: nullableNumberToCanonical(record.support),
  rnd: nullableNumberToCanonical(record.rnd),
  other: nullableNumberToCanonical(record.other),
});

export const toSaasCostsUpsertPayload = (
  month: string,
  values: SaasCostsFormValues,
): SaasCostsMonthUpsertPayload => {
  const infrastructure = canonicalToNullableNumber(values.infrastructure);
  const support = canonicalToNullableNumber(values.support);
  const rnd = canonicalToNullableNumber(values.rnd);
  const other = canonicalToNullableNumber(values.other);

  return {
    periodStart: toPeriodStart(month),
    infrastructure,
    support,
    rnd,
    other,
    entries: [
      { costType: "INFRASTRUCTURE", amount: infrastructure },
      { costType: "SUPPORT", amount: support },
      { costType: "RND", amount: rnd },
      { costType: "OTHER", amount: other },
    ],
  };
};
