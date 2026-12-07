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
  FinanceMonthRecord,
  FinanceMonthUpsertPayload,
  HrMonthRecord,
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
const SIGNED_INTEGER_REGEX = /^-?\d{1,4}$/;
const NON_NEGATIVE_INT_REGEX = /^\d{1,7}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const optionalMoneyString = z
  .string()
  .trim()
  .refine((v) => v === "" || NON_NEGATIVE_MONEY_REGEX.test(v), "Số tiền phải từ 0 trở lên.");

const optionalNotesString = z.string().trim().max(2000, "Ghi chú tối đa 2.000 ký tự.");

/* ── 1. Tài chính ── */

export const financeFormSchema = z
  .object({
    revProject: optionalMoneyString,
    revSaas: optionalMoneyString,
    revService: optionalMoneyString,
    revOther: optionalMoneyString,
    cogsProject: optionalMoneyString,
    cogsSaas: optionalMoneyString,
    cogsService: optionalMoneyString,
    cogsOther: optionalMoneyString,
    taxAmount: optionalMoneyString,
    notes: optionalNotesString,
  })
  .superRefine((v, ctx) => {
    const revOther = canonicalToNullableNumber(v.revOther) ?? 0;
    const cogsOther = canonicalToNullableNumber(v.cogsOther) ?? 0;
    if ((revOther > 0 || cogsOther > 0) && v.notes.trim().length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["notes"],
        message: "Bắt buộc nhập ghi chú khi nguồn “Khác” lớn hơn 0.",
      });
    }
  });

export type FinanceFormValues = z.infer<typeof financeFormSchema>;

export const EMPTY_FINANCE_FORM: FinanceFormValues = {
  revProject: "",
  revSaas: "",
  revService: "",
  revOther: "",
  cogsProject: "",
  cogsSaas: "",
  cogsService: "",
  cogsOther: "",
  taxAmount: "",
  notes: "",
};

export const toFinanceFormValues = (record: FinanceMonthRecord): FinanceFormValues => ({
  revProject: nullableNumberToCanonical(record.revenue.project),
  revSaas: nullableNumberToCanonical(record.revenue.saas),
  revService: nullableNumberToCanonical(record.revenue.service),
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
    other: canonicalToNullableNumber(values.revOther),
  };
  const costOfGoods = {
    project: canonicalToNullableNumber(values.cogsProject),
    saas: canonicalToNullableNumber(values.cogsSaas),
    service: canonicalToNullableNumber(values.cogsService),
    other: canonicalToNullableNumber(values.cogsOther),
  };
  const taxAmount = canonicalToNullableNumber(values.taxAmount);
  const notes = values.notes.trim() || null;

  return {
    periodStart: toPeriodStart(month),
    revenue,
    costOfGoods,
    taxAmount,
    notes,
    entries: [
      { entryType: "REVENUE", stream: "PROJECT", amount: revenue.project, notes },
      { entryType: "REVENUE", stream: "SAAS", amount: revenue.saas, notes },
      { entryType: "REVENUE", stream: "SERVICE", amount: revenue.service, notes },
      { entryType: "REVENUE", stream: "OTHER", amount: revenue.other, notes },
      { entryType: "COST_OF_GOODS", stream: "PROJECT", amount: costOfGoods.project, notes },
      { entryType: "COST_OF_GOODS", stream: "SAAS", amount: costOfGoods.saas, notes },
      { entryType: "COST_OF_GOODS", stream: "SERVICE", amount: costOfGoods.service, notes },
      { entryType: "COST_OF_GOODS", stream: "OTHER", amount: costOfGoods.other, notes },
      { entryType: "TAX", stream: null, amount: taxAmount, notes },
    ],
  };
};

/* ── 2. Kế toán ── */

export const accountingFormSchema = z.object({
  currentAssets: optionalMoneyString,
  nonCurrentAssets: optionalMoneyString,
  currentLiabilities: optionalMoneyString,
  longTermLiabilities: optionalMoneyString,
  equity: optionalMoneyString,
  closingStatus: z.enum(CLOSING_STATUSES),
  balanceNotes: optionalNotesString,
  bankBalance: optionalMoneyString,
  cashOnHand: optionalMoneyString,
  operatingReserveMonths: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || NON_NEGATIVE_DECIMAL_REGEX.test(v),
      "Số tháng dự phòng phải là số không âm.",
    ),
  fundNotes: optionalNotesString,
});

export type AccountingFormValues = z.infer<typeof accountingFormSchema>;

export const EMPTY_ACCOUNTING_FORM: AccountingFormValues = {
  currentAssets: "",
  nonCurrentAssets: "",
  currentLiabilities: "",
  longTermLiabilities: "",
  equity: "",
  closingStatus: "OPEN",
  balanceNotes: "",
  bankBalance: "",
  cashOnHand: "",
  operatingReserveMonths: "",
  fundNotes: "",
};

export const toAccountingFormValues = (record: AccountingMonthRecord): AccountingFormValues => ({
  currentAssets: nullableNumberToCanonical(record.balanceSheet.currentAssets),
  nonCurrentAssets: nullableNumberToCanonical(record.balanceSheet.nonCurrentAssets),
  currentLiabilities: nullableNumberToCanonical(record.balanceSheet.currentLiabilities),
  longTermLiabilities: nullableNumberToCanonical(record.balanceSheet.longTermLiabilities),
  equity: nullableNumberToCanonical(record.balanceSheet.equity),
  closingStatus: record.balanceSheet.closingStatus,
  balanceNotes: record.balanceSheet.notes ?? "",
  bankBalance: nullableNumberToCanonical(record.cashFund.bankBalance),
  cashOnHand: nullableNumberToCanonical(record.cashFund.cashOnHand),
  operatingReserveMonths: nullableNumberToCanonical(record.cashFund.operatingReserveMonths),
  fundNotes: record.cashFund.notes ?? "",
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
    notes: values.balanceNotes.trim() || null,
  },
  cashFund: {
    bankBalance: canonicalToNullableNumber(values.bankBalance),
    cashOnHand: canonicalToNullableNumber(values.cashOnHand),
    operatingReserveMonths: canonicalToNullableNumber(values.operatingReserveMonths),
    notes: values.fundNotes.trim() || null,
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

export const hrFormSchema = z.object({
  ...workforceShape,
  trainingHours: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || NON_NEGATIVE_DECIMAL_REGEX.test(v),
      "Giờ đào tạo phải là số từ 0 trở lên.",
    ),
  mandatoryTrainingPercent: z
    .string()
    .trim()
    .refine((v) => {
      if (v === "") return true;
      if (!NON_NEGATIVE_DECIMAL_REGEX.test(v)) return false;
      const n = Number(v);
      return n >= 0 && n <= 100;
    }, "Tỷ lệ đào tạo bắt buộc từ 0 đến 100%."),
  enps: z
    .string()
    .trim()
    .refine((v) => {
      if (v === "") return true;
      if (!SIGNED_INTEGER_REGEX.test(v)) return false;
      const n = Number(v);
      return n >= -100 && n <= 100;
    }, "Điểm eNPS nằm trong khoảng -100 đến 100."),
  headcount: z
    .string()
    .trim()
    .refine((v) => v === "" || NON_NEGATIVE_INT_REGEX.test(v), "Quân số phải là số nguyên từ 0."),
  plannedHires: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || NON_NEGATIVE_INT_REGEX.test(v),
      "Số tuyển dự kiến phải là số nguyên từ 0.",
    ),
  hiringNotes: optionalNotesString,
  baseSalary: optionalMoneyString,
  bonusAllowance: optionalMoneyString,
  insuranceWelfare: optionalMoneyString,
  trainingRecruiting: optionalMoneyString,
  costNotes: optionalNotesString,
});

export type HrFormValues = z.infer<typeof hrFormSchema>;

export const EMPTY_HR_FORM: HrFormValues = {
  ...EMPTY_WORKFORCE_FORM,
  trainingHours: "",
  mandatoryTrainingPercent: "",
  enps: "",
  headcount: "",
  plannedHires: "",
  hiringNotes: "",
  baseSalary: "",
  bonusAllowance: "",
  insuranceWelfare: "",
  trainingRecruiting: "",
  costNotes: "",
};

export const toHrFormValues = (record: HrMonthRecord): HrFormValues => ({
  ...(Object.fromEntries(
    HR_WORKFORCE_KEYS.map((key) => [key, nullableNumberToCanonical(record.metrics.workforce[key])]),
  ) as Record<HrWorkforceKey, string>),
  trainingHours: nullableNumberToCanonical(record.metrics.trainingHours),
  mandatoryTrainingPercent: nullableNumberToCanonical(record.metrics.mandatoryTrainingPercent),
  enps: nullableNumberToCanonical(record.metrics.enps),
  headcount: nullableNumberToCanonical(record.metrics.headcount),
  plannedHires: nullableNumberToCanonical(record.hiringPlan.plannedHires),
  hiringNotes: record.hiringPlan.notes ?? "",
  baseSalary: nullableNumberToCanonical(record.personnelCost.baseSalary),
  bonusAllowance: nullableNumberToCanonical(record.personnelCost.bonusAllowance),
  insuranceWelfare: nullableNumberToCanonical(record.personnelCost.insuranceWelfare),
  trainingRecruiting: nullableNumberToCanonical(record.personnelCost.trainingRecruiting),
  costNotes: record.personnelCost.notes ?? "",
});

export const toHrUpsertPayload = (month: string, values: HrFormValues): HrMonthUpsertPayload => ({
  periodStart: toPeriodStart(month),
  metrics: {
    trainingHours: canonicalToNullableNumber(values.trainingHours),
    mandatoryTrainingPercent: canonicalToNullableNumber(values.mandatoryTrainingPercent),
    enps: canonicalToNullableNumber(values.enps),
    headcount: canonicalToNullableNumber(values.headcount),
    workforce: Object.fromEntries(
      HR_WORKFORCE_KEYS.map((key) => [key, canonicalToNullableNumber(values[key])]),
    ) as HrMonthUpsertPayload["metrics"]["workforce"],
  },
  hiringPlan: {
    plannedHires: canonicalToNullableNumber(values.plannedHires),
    notes: values.hiringNotes.trim() || null,
  },
  personnelCost: {
    baseSalary: canonicalToNullableNumber(values.baseSalary),
    bonusAllowance: canonicalToNullableNumber(values.bonusAllowance),
    insuranceWelfare: canonicalToNullableNumber(values.insuranceWelfare),
    trainingRecruiting: canonicalToNullableNumber(values.trainingRecruiting),
    notes: values.costNotes.trim() || null,
  },
});

/* ── 6. SaaS — Thuê bao & Chi phí sản phẩm ── */

export const SAAS_CATEGORY_NONE = "__none__";

export const saasSubscriptionRowSchema = z
  .object({
    productId: z.string(),
    productName: z.string().trim().min(1, "Vui lòng chọn hoặc nhập sản phẩm."),
    customerName: z.string().trim().min(1, "Vui lòng nhập tên khách hàng."),
    saasCategoryId: z.string(),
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
        productId: record.productId ? String(record.productId) : "",
        productName: record.productName,
        customerName: record.customerName,
        saasCategoryId: record.saasCategoryId ? String(record.saasCategoryId) : SAAS_CATEGORY_NONE,
        mrr: nullableNumberToCanonical(record.mrr),
        startDate: record.startDate,
        endDate: record.endDate ?? "",
        status: record.status,
        renewedAt: record.renewedAt ?? "",
        notes: record.notes ?? "",
      }
    : {
        productId: "",
        productName: "",
        customerName: "",
        saasCategoryId: SAAS_CATEGORY_NONE,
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
  productId: values.productId ? Number(values.productId) : null,
  productName: values.productName.trim(),
  customerName: values.customerName.trim(),
  saasCategoryId:
    values.saasCategoryId && values.saasCategoryId !== SAAS_CATEGORY_NONE
      ? Number(values.saasCategoryId)
      : null,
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
  notes: optionalNotesString,
});

export type SaasCostsFormValues = z.infer<typeof saasCostsFormSchema>;

export const EMPTY_SAAS_COSTS_FORM: SaasCostsFormValues = {
  infrastructure: "",
  support: "",
  rnd: "",
  other: "",
  notes: "",
};

export const toSaasCostsFormValues = (record: SaasCostsMonthRecord): SaasCostsFormValues => ({
  infrastructure: nullableNumberToCanonical(record.infrastructure),
  support: nullableNumberToCanonical(record.support),
  rnd: nullableNumberToCanonical(record.rnd),
  other: nullableNumberToCanonical(record.other),
  notes: record.notes ?? "",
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
    notes: values.notes.trim() || null,
    entries: [
      { costType: "INFRASTRUCTURE", amount: infrastructure },
      { costType: "SUPPORT", amount: support },
      { costType: "RND", amount: rnd },
      { costType: "OTHER", amount: other },
    ],
  };
};
