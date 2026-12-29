import type { Path } from "react-hook-form";
import { z } from "zod";
import { CLOSING_STATUSES, SAAS_SUBSCRIPTION_STATUSES } from "../constants/data-entry.constants";
import { HR_WORKFORCE_KEYS } from "../constants/data-entry.constants";
import type {
  HrWorkforceKey,
  AccountingMonthRecord,
  AccountingMonthUpsertPayload,
  FinanceMonthData,
  FinanceMonthUpsertPayload,
  HrMonthData,
  HrMonthUpsertPayload,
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
const NON_NEGATIVE_INT_REGEX = /^\d{1,7}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const optionalMoneyString = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || NON_NEGATIVE_MONEY_REGEX.test(v),
    "validation.dataEntry.amountMustBe0OrMore",
  );

// Vốn chủ sở hữu có thể âm khi lỗ lũy kế vượt vốn góp (BE MonthlyMetricCatalog cho phép -MaxMoney).
const SIGNED_MONEY_REGEX = /^-?\d{1,17}(\.\d{1,2})?$/;
const optionalSignedMoneyString = z
  .string()
  .trim()
  .refine((v) => v === "" || SIGNED_MONEY_REGEX.test(v), "validation.dataEntry.invalidAmount");

// BE giới hạn PnL tính thuế ở ±999.999.999.999.999,99 (15 chữ số phần nguyên).
const TAXABLE_PROFIT_REGEX = /^-?\d{1,15}(\.\d{1,2})?$/;
const optionalTaxableProfitString = z
  .string()
  .trim()
  .refine((v) => v === "" || TAXABLE_PROFIT_REGEX.test(v), "validation.dataEntry.invalidAmount");

const optionalNotesString = z
  .string()
  .trim()
  .max(2000, "validation.companyExpenses.noteMustBeAtMost2000");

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
    notes: optionalNotesString,
  })
  // BE bắt buộc giải trình khi có Doanh thu khác.
  .refine((data) => !(Number(data.revOther || 0) > 0) || data.notes.length > 0, {
    message: "validation.dataEntry.noteTheSourceOfOtherRevenue",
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

  return {
    periodStart: toPeriodStart(month),
    revenue,
    costOfGoods,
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
  fundLoan: optionalMoneyString,
  taxableProfit: optionalTaxableProfitString,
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
  fundLoan: "",
  taxableProfit: "",
};

/** Lỗi BE của section FINANCE → ô trên form Kế toán. */
export const ACCOUNTING_FORM_FIELD_MAP: Record<string, Path<AccountingFormValues>> = {
  taxableProfit: "taxableProfit",
  "values.taxableProfit": "taxableProfit",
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
  fundLoan: nullableNumberToCanonical(record.cashFund.fundLoan),
  taxableProfit: nullableNumberToCanonical(record.taxableProfit),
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
    fundLoan: canonicalToNullableNumber(values.fundLoan),
  },
  taxableProfit: canonicalToNullableNumber(values.taxableProfit),
});

/* ── 3. Nhân sự ── */

const workforceField = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || NON_NEGATIVE_INT_REGEX.test(v),
    "validation.dataEntry.valueMustBeAWholeNumberFrom",
  );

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

export const hrFormSchema = z
  .object({
    ...workforceShape,
    existingHeadcount: workforceField,
    officialHeadcount: workforceField,
    // Khoá `u{orgUnitId}` (có chữ đứng đầu để React Hook Form không hiểu nhầm thành chỉ số mảng).
    // Ô của đơn vị chưa từng nhập chưa có giá trị trong form (undefined) → coi như để trống.
    departments: z.record(z.string(), workforceField.optional()),
    baseSalary: optionalMoneyString,
    bonusAllowance: optionalMoneyString,
    insuranceWelfare: optionalMoneyString,
    trainingRecruiting: optionalMoneyString,
  })
  // Không chính thức = Hiện hữu − Chính thức nên Chính thức không được vượt Hiện hữu (BE cũng chặn).
  // `officialExceeds` không phải ô nhập: là dòng báo lỗi trong thẻ Quân Số (`data-field="officialExceeds"`).
  .refine(
    (data) =>
      data.officialHeadcount === "" ||
      (data.existingHeadcount !== "" &&
        Number(data.officialHeadcount) <= Number(data.existingHeadcount)),
    {
      message: "validation.dataEntry.officialEmployeesExceedTheCurrentHeadcount",
      path: ["officialExceeds"],
    },
  );

export type HrFormValues = z.infer<typeof hrFormSchema>;

export const EMPTY_HR_FORM: HrFormValues = {
  ...EMPTY_WORKFORCE_FORM,
  existingHeadcount: "",
  officialHeadcount: "",
  departments: {},
  baseSalary: "",
  bonusAllowance: "",
  insuranceWelfare: "",
  trainingRecruiting: "",
};

export const toHrFormValues = (record: HrMonthData): HrFormValues => ({
  ...(Object.fromEntries(
    HR_WORKFORCE_KEYS.map((key) => [key, nullableNumberToCanonical(record.metrics.workforce[key])]),
  ) as Record<HrWorkforceKey, string>),
  // Tháng cũ chỉ có Quân số nhập tay → điền luôn vào Hiện hữu, để lưu lại không mất tổng.
  existingHeadcount: nullableNumberToCanonical(
    record.metrics.existingHeadcount ?? record.metrics.headcount,
  ),
  officialHeadcount: nullableNumberToCanonical(record.metrics.officialHeadcount),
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

/** `existingOrgUnitIds`: bỏ quân số của đơn vị đã xoá, BE từ chối cả lần lưu nếu gửi lại; undefined = chưa rõ, gửi hết. */
export const toHrUpsertPayload = (
  month: string,
  values: HrFormValues,
  existingOrgUnitIds?: ReadonlySet<string>,
): HrMonthUpsertPayload => ({
  periodStart: toPeriodStart(month),
  metrics: {
    existingHeadcount: canonicalToNullableNumber(values.existingHeadcount),
    officialHeadcount: canonicalToNullableNumber(values.officialHeadcount),
    departments: Object.fromEntries(
      Object.entries(values.departments)
        .map(
          ([field, value]) =>
            [
              field.slice(HR_DEPARTMENT_FIELD_PREFIX.length),
              canonicalToNullableNumber(value ?? ""),
            ] as const,
        )
        .filter(([orgUnitId]) => existingOrgUnitIds?.has(orgUnitId) ?? true),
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

/* ── 5. SaaS — Thuê bao & Chi phí sản phẩm ── */

export const SAAS_CATEGORY_NONE = "__none__";
export const SAAS_PRODUCT_NONE = "__none__";
export const SAAS_PARTNER_NONE = "__none__";

export const saasSubscriptionRowSchema = z
  .object({
    partnerId: z.string(),
    saasCategoryId: z.string(),
    productId: z.string(),
    mrr: optionalMoneyString,
    commissionAmount: optionalMoneyString,
    startDate: z
      .string()
      .trim()
      .refine((v) => ISO_DATE_REGEX.test(v), "validation.crm.selectAStartDate"),
    endDate: z
      .string()
      .trim()
      .refine((v) => v === "" || ISO_DATE_REGEX.test(v), "validation.dataEntry.invalidEndDate"),
    status: z.enum(SAAS_SUBSCRIPTION_STATUSES),
    renewedAt: z
      .string()
      .trim()
      .refine((v) => v === "" || ISO_DATE_REGEX.test(v), "validation.dataEntry.invalidRenewalDate"),
    notes: optionalNotesString,
  })
  .superRefine((v, ctx) => {
    if (!v.partnerId || v.partnerId === SAAS_PARTNER_NONE) {
      ctx.addIssue({
        code: "custom",
        path: ["partnerId"],
        message: "validation.dataEntry.selectACustomer",
      });
    }

    const hasCategory = Boolean(v.saasCategoryId && v.saasCategoryId !== SAAS_CATEGORY_NONE);
    const hasProduct = Boolean(v.productId && v.productId !== SAAS_PRODUCT_NONE);
    if (!hasCategory && !hasProduct) {
      ctx.addIssue({
        code: "custom",
        path: ["saasCategoryId"],
        message: "validation.dataEntry.selectAMebiosPlanOrAProduct",
      });
      ctx.addIssue({
        code: "custom",
        path: ["productId"],
        message: "validation.dataEntry.selectAMebiosPlanOrAProduct",
      });
    }

    if (v.endDate && v.startDate && v.endDate < v.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "validation.approvalWorkflows.theEndDateCannotBeBeforeThe",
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
        commissionAmount: nullableNumberToCanonical(record.commissionAmount),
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
        commissionAmount: "",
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
  commissionAmount: canonicalToNullableNumber(values.commissionAmount),
  startDate: values.startDate,
  endDate: values.endDate.trim() || null,
  status: values.status,
  renewedAt: values.renewedAt.trim() || null,
  notes: values.notes.trim() || null,
});
