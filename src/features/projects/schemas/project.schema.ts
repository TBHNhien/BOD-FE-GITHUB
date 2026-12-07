import type { Path } from "react-hook-form";
import { z } from "zod";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import {
  PROJECT_CONTRACT_STATUS_LIST,
  PROJECT_LIFECYCLE_LIST,
  PROJECT_PHASE_STATUS,
  PROJECT_PHASE_STATUS_LIST,
  PROJECT_RESOURCE_ROLES,
  PROJECT_SCHEDULE_LIST,
} from "../constants/project.constants";
import {
  apiMoneyToInput,
  checkMoneyInput,
  inputMoneyToApi,
  type MoneyInputIssue,
} from "../utils/project.money";
import type {
  PhaseAllocationItem,
  PhaseAllocationsWritePayload,
  PhaseAllocationWriteItem,
  PhaseFinanceUpdatePayload,
} from "../types/project-dossier.type";
import {
  EMPTY_PROJECT_RESOURCES,
  type ProjectContract,
  type ProjectContractWritePayload,
  type ProjectCreatePayload,
  type ProjectDetail,
  type ProjectPhase,
  type ProjectPhaseCreatePayload,
  type ProjectPhaseFinance,
  type ProjectPhaseUpdatePayload,
  type ProjectProgressWritePayload,
  type ProjectResources,
  type ProjectUpdatePayload,
} from "../types/project.type";

const optionalDate = z.string();

export const projectSchema = z
  .object({
    code: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập mã dự án.")
      .max(100, "Mã dự án tối đa 100 ký tự."),
    name: z
      .string()
      .trim()
      .min(3, "Tên dự án tối thiểu 3 ký tự.")
      .max(200, "Tên dự án tối đa 200 ký tự."),
    description: z.string().trim().max(2000, "Mô tả tối đa 2000 ký tự."),
    customerPartnerId: z.string(),
    managerUserId: z.string(),
    industryIds: z.array(z.number().int().positive()),
    salesUserIds: z.array(z.number().int().positive()),
    resources: z.object({
      dev: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
      ba: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
      qa: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
      implementation: z
        .number()
        .int("Số nhân sự phải là số nguyên.")
        .min(0, "Số nhân sự không được âm."),
      supportOps: z
        .number()
        .int("Số nhân sự phải là số nguyên.")
        .min(0, "Số nhân sự không được âm."),
      pmo: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
    }),
    architectureType: z.string().trim().max(100, "Kiến trúc tối đa 100 ký tự."),
    technologyStack: z.string().trim().max(1000, "Công nghệ tối đa 1000 ký tự."),
    objective: z.string().trim().max(2000, "Mục tiêu tối đa 2000 ký tự."),
    businessValue: z.string().trim().max(2000, "Giá trị mang lại tối đa 2000 ký tự."),
    headcount: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
    estimatedManMonths: z.number().min(0, "Man-month không được âm."),
    startDate: optionalDate,
    plannedEndDate: optionalDate,
    plannedAcceptanceDate: optionalDate,
    actualEndDate: optionalDate,
    progressMethod: z
      .string()
      .trim()
      .min(1, "Vui lòng chọn phương thức tiến độ.")
      .max(50, "Phương thức tiến độ tối đa 50 ký tự."),
    delayWarningDays: z
      .number()
      .int("Số ngày cảnh báo phải là số nguyên.")
      .min(0, "Không được âm."),
    notificationEnabled: z.boolean(),
    status: z.enum(PROJECT_LIFECYCLE_LIST, "Vui lòng chọn trạng thái dự án."),
    /** Chỉ dùng khi mở khóa ACCEPTED/CANCELLED — không gửi trong PUT project. */
    statusChangeReason: z.string().trim().max(2000, "Lý do tối đa 2000 ký tự."),
  })
  .refine(
    (data) => !data.startDate || !data.plannedEndDate || data.plannedEndDate >= data.startDate,
    {
      message: "Ngày kết thúc dự kiến phải lớn hơn hoặc bằng ngày khởi động.",
      path: ["plannedEndDate"],
    },
  )
  .refine(
    (data) =>
      !data.startDate ||
      !data.plannedAcceptanceDate ||
      data.plannedAcceptanceDate >= data.startDate,
    {
      message: "Ngày nghiệm thu dự kiến phải lớn hơn hoặc bằng ngày khởi động.",
      path: ["plannedAcceptanceDate"],
    },
  );

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const PROJECT_FORM_DEFAULTS: ProjectFormValues = {
  code: "",
  name: "",
  description: "",
  customerPartnerId: "none",
  managerUserId: "none",
  industryIds: [],
  salesUserIds: [],
  resources: { ...EMPTY_PROJECT_RESOURCES },
  architectureType: "modular_monolith",
  technologyStack: "",
  objective: "",
  businessValue: "",
  headcount: 1,
  estimatedManMonths: 1,
  startDate: "",
  plannedEndDate: "",
  plannedAcceptanceDate: "",
  actualEndDate: "",
  progressMethod: "MANUAL",
  delayWarningDays: 7,
  notificationEnabled: true,
  status: "PLANNED",
  statusChangeReason: "",
};

export const PROJECT_FORM_FIELD_MAP: Record<string, Path<ProjectFormValues>> = {
  Code: "code",
  Name: "name",
  Description: "description",
  CustomerPartnerId: "customerPartnerId",
  ManagerUserId: "managerUserId",
  IndustryIds: "industryIds",
  SalesUserIds: "salesUserIds",
  Resources: "resources",
  ArchitectureType: "architectureType",
  TechnologyStack: "technologyStack",
  Objective: "objective",
  BusinessValue: "businessValue",
  Headcount: "headcount",
  EstimatedManMonths: "estimatedManMonths",
  StartDate: "startDate",
  PlannedEndDate: "plannedEndDate",
  PlannedAcceptanceDate: "plannedAcceptanceDate",
  ActualEndDate: "actualEndDate",
  "Configuration.ProgressMethod": "progressMethod",
  "Configuration.DelayWarningDays": "delayWarningDays",
  "Configuration.NotificationEnabled": "notificationEnabled",
  "configuration.progressMethod": "progressMethod",
  "configuration.delayWarningDays": "delayWarningDays",
  "configuration.notificationEnabled": "notificationEnabled",
  Status: "status",
  Reason: "statusChangeReason",
};

const emptyToNull = (value: string): string | null => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const resourcesOf = (values: ProjectFormValues): ProjectResources => {
  const resources = { ...EMPTY_PROJECT_RESOURCES };
  for (const role of PROJECT_RESOURCE_ROLES) {
    resources[role] = values.resources[role] ?? 0;
  }
  return resources;
};

const profileFieldsOf = (values: ProjectFormValues) => ({
  name: values.name,
  description: emptyToNull(values.description),
  managerUserId: values.managerUserId === "none" ? null : Number(values.managerUserId),
  industryIds: values.industryIds,
  architectureType: values.architectureType.trim(),
  technologyStack: values.technologyStack.trim(),
  objective: values.objective.trim(),
  businessValue: values.businessValue.trim(),
  startDate: emptyToNull(values.startDate),
  plannedEndDate: emptyToNull(values.plannedEndDate),
  plannedAcceptanceDate: emptyToNull(values.plannedAcceptanceDate),
  actualEndDate: emptyToNull(values.actualEndDate),
});

export const toProjectFormValues = (record: ProjectDetail): ProjectFormValues => ({
  code: record.code,
  name: record.name,
  description: record.description ?? "",
  customerPartnerId: record.customerPartnerId ? String(record.customerPartnerId) : "none",
  managerUserId: record.managerUserId ? String(record.managerUserId) : "none",
  industryIds: record.industries.map((industry) => industry.id),
  architectureType: record.architectureType || PROJECT_FORM_DEFAULTS.architectureType,
  technologyStack: record.technologyStack ?? "",
  objective: record.objective ?? "",
  businessValue: record.businessValue ?? "",
  headcount: record.headcount ?? 0,
  estimatedManMonths: record.estimatedManMonths ?? 0,
  startDate: record.startDate ?? "",
  plannedEndDate: record.plannedEndDate ?? "",
  plannedAcceptanceDate: record.plannedAcceptanceDate ?? "",
  actualEndDate: record.actualEndDate ?? "",
  progressMethod: record.configuration?.progressMethod || PROJECT_FORM_DEFAULTS.progressMethod,
  delayWarningDays:
    record.configuration?.delayWarningDays ?? PROJECT_FORM_DEFAULTS.delayWarningDays,
  notificationEnabled:
    record.configuration?.notificationEnabled ?? PROJECT_FORM_DEFAULTS.notificationEnabled,
  status: record.status,
  statusChangeReason: "",
  salesUserIds: record.salesUserIds ?? [],
  resources: { ...EMPTY_PROJECT_RESOURCES, ...record.resources },
});

export const toProjectCreate = (values: ProjectFormValues): ProjectCreatePayload => ({
  code: values.code.trim(),
  ...profileFieldsOf(values),
  customerPartnerId:
    values.customerPartnerId === "none" || !values.customerPartnerId.trim()
      ? null
      : Number(values.customerPartnerId),
  configuration: {
    progressMethod: values.progressMethod.trim(),
    delayWarningDays: values.delayWarningDays,
    notificationEnabled: values.notificationEnabled,
  },
  salesUserIds: values.salesUserIds,
  resources: resourcesOf(values),
});

/** PUT bỏ customerPartnerId/configuration khi đã có; chỉ gửi customer khi gán lần đầu. */
export const toProjectUpdate = (
  values: ProjectFormValues,
  current: ProjectDetail,
  expectedProjectRevision: number,
): ProjectUpdatePayload => {
  const base = {
    ...profileFieldsOf(values),
    code: values.code.trim(),
    expectedProjectRevision,
    salesUserIds: values.salesUserIds,
    resources: resourcesOf(values),
  };
  if (!current.customerPartnerId && values.customerPartnerId !== "none") {
    return { ...base, customerPartnerId: Number(values.customerPartnerId) };
  }
  return base;
};

/** @deprecated Dùng toProjectCreate / toProjectUpdate. */
export const toProjectUpsert = toProjectCreate;

const MONEY_ISSUE_MESSAGE: Record<MoneyInputIssue, string> = {
  invalid: "Số tiền không hợp lệ.",
  negative: "Không được âm.",
  precision: "Tối đa 17 chữ số phần nguyên và 2 chữ số thập phân.",
};

const refineMoneyFields = <T extends Record<string, string>>(
  values: T,
  fields: readonly { name: keyof T & string; required: boolean }[],
  ctx: z.RefinementCtx,
) => {
  for (const { name, required } of fields) {
    const input = values[name];
    if (input.length === 0) {
      if (required) {
        ctx.addIssue({ code: "custom", message: "Vui lòng nhập số tiền.", path: [name] });
      }
      continue;
    }
    const issue = checkMoneyInput(input, false);
    if (issue) {
      ctx.addIssue({ code: "custom", message: MONEY_ISSUE_MESSAGE[issue], path: [name] });
    }
  }
};

const toApiNumber = (input: string): number => Number(inputMoneyToApi(input) ?? "0");

const toOptionalApiNumber = (input: string): number | null =>
  input.length > 0 ? toApiNumber(input) : null;

export const contractSchema = z
  .object({
    contractNumber: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập số hợp đồng.")
      .max(100, "Số hợp đồng tối đa 100 ký tự."),
    name: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên hợp đồng.")
      .max(200, "Tên hợp đồng tối đa 200 ký tự."),
    description: z.string().trim().max(2000, "Mô tả tối đa 2000 ký tự."),
    contractValue: z.string().trim(),
    taxAmount: z.string().trim(),
    currency: z
      .string()
      .trim()
      .toUpperCase()
      .length(3, "Mã tiền tệ gồm 3 chữ cái.")
      .regex(/^[A-Z]{3}$/, "Mã tiền tệ gồm 3 chữ cái."),
    status: z.enum(PROJECT_CONTRACT_STATUS_LIST, "Vui lòng chọn trạng thái hợp đồng."),
    signedDate: optionalDate,
    effectiveDate: optionalDate,
    expiryDate: optionalDate,
    paymentTerms: z.string().trim().max(2000, "Điều khoản thanh toán tối đa 2000 ký tự."),
    notes: z.string().trim().max(2000, "Ghi chú tối đa 2000 ký tự."),
  })
  .superRefine((values, ctx) => {
    refineMoneyFields(
      values,
      [
        { name: "contractValue", required: true },
        { name: "taxAmount", required: false },
      ],
      ctx,
    );
    if (values.status !== "DRAFT" && !values.signedDate) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày ký bắt buộc với trạng thái này.",
        path: ["signedDate"],
      });
    }
    if (values.status === "EFFECTIVE" && !values.effectiveDate) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày hiệu lực bắt buộc khi hợp đồng đang hiệu lực.",
        path: ["effectiveDate"],
      });
    }
    if (values.signedDate && values.effectiveDate && values.effectiveDate < values.signedDate) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày hiệu lực phải từ ngày ký trở đi.",
        path: ["effectiveDate"],
      });
    }
    const expiryAnchor = values.effectiveDate || values.signedDate;
    if (values.expiryDate && expiryAnchor && values.expiryDate < expiryAnchor) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày hết hạn phải từ ngày hiệu lực hoặc ngày ký trở đi.",
        path: ["expiryDate"],
      });
    }
  });

export type ContractFormValues = z.infer<typeof contractSchema>;

export const CONTRACT_FORM_DEFAULTS: ContractFormValues = {
  contractNumber: "",
  name: "",
  description: "",
  contractValue: "",
  taxAmount: "",
  currency: "VND",
  status: "DRAFT",
  signedDate: "",
  effectiveDate: "",
  expiryDate: "",
  paymentTerms: "",
  notes: "",
};

export const CONTRACT_FORM_FIELD_MAP: Record<string, Path<ContractFormValues>> = {
  ContractNumber: "contractNumber",
  Name: "name",
  Description: "description",
  ContractValue: "contractValue",
  TaxAmount: "taxAmount",
  Currency: "currency",
  Status: "status",
  SignedDate: "signedDate",
  EffectiveDate: "effectiveDate",
  ExpiryDate: "expiryDate",
  PaymentTerms: "paymentTerms",
  Notes: "notes",
};

export const toContractFormValues = (contract: ProjectContract | null): ContractFormValues => {
  if (!contract) return CONTRACT_FORM_DEFAULTS;
  return {
    contractNumber: contract.contractNumber,
    name: contract.name,
    description: contract.description ?? "",
    contractValue: apiMoneyToInput(contract.contractValue),
    taxAmount: apiMoneyToInput(contract.taxAmount),
    currency: contract.currency || "VND",
    status: contract.status,
    signedDate: contract.signedDate ?? "",
    effectiveDate: contract.effectiveDate ?? "",
    expiryDate: contract.expiryDate ?? "",
    paymentTerms: contract.paymentTerms ?? "",
    notes: contract.notes ?? "",
  };
};

export const toContractWrite = (
  values: ContractFormValues,
  expectedProjectRevision: number,
): ProjectContractWritePayload => ({
  expectedProjectRevision,
  valueAsOfDate: todayInBusinessZone(),
  contractNumber: values.contractNumber.trim(),
  name: values.name.trim(),
  description: emptyToNull(values.description),
  contractValue: toApiNumber(values.contractValue),
  taxAmount: toOptionalApiNumber(values.taxAmount),
  currency: values.currency,
  status: "DRAFT",
  signedDate: emptyToNull(values.signedDate),
  effectiveDate: emptyToNull(values.effectiveDate),
  expiryDate: emptyToNull(values.expiryDate),
  paymentTerms: emptyToNull(values.paymentTerms),
  notes: emptyToNull(values.notes),
});

const phaseMoneyField = z.string().trim();

const phaseMonthSchema = z.object({
  month: z.string().trim(),
  receivedAmount: phaseMoneyField,
  paidAmount: phaseMoneyField,
});

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export const phaseSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên giai đoạn.")
      .max(200, "Tên giai đoạn tối đa 200 ký tự."),
    status: z.enum(PROJECT_PHASE_STATUS_LIST, "Vui lòng chọn trạng thái giai đoạn."),
    contractValue: phaseMoneyField,
    revenue: phaseMoneyField,
    actualCost: phaseMoneyField,
    actualStartDate: optionalDate,
    actualEndDate: optionalDate,
    acceptedDate: optionalDate,
    monthlyCash: z.array(phaseMonthSchema),
  })
  .superRefine((values, ctx) => {
    refineMoneyFields(
      {
        contractValue: values.contractValue,
        revenue: values.revenue,
        actualCost: values.actualCost,
      },
      [
        { name: "contractValue", required: false },
        { name: "revenue", required: false },
        { name: "actualCost", required: false },
      ],
      ctx,
    );
    const today = todayInBusinessZone();
    const currentMonth = today.slice(0, 7);
    for (const field of ["actualStartDate", "actualEndDate", "acceptedDate"] as const) {
      if (values[field] && values[field] > today) {
        ctx.addIssue({
          code: "custom",
          message: "Ngày không được ở tương lai.",
          path: [field],
        });
      }
    }
    if (values.actualEndDate && !values.actualStartDate) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày kết thúc thực tế yêu cầu ngày bắt đầu thực tế.",
        path: ["actualEndDate"],
      });
    }
    if (
      values.actualStartDate &&
      values.actualEndDate &&
      values.actualEndDate < values.actualStartDate
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày kết thúc thực tế phải từ ngày bắt đầu trở đi.",
        path: ["actualEndDate"],
      });
    }
    if (
      values.actualStartDate &&
      values.acceptedDate &&
      values.acceptedDate < values.actualStartDate
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ngày nghiệm thu phải từ ngày bắt đầu thực tế trở đi.",
        path: ["acceptedDate"],
      });
    }
    if (values.monthlyCash.length > 0 && !values.actualStartDate) {
      ctx.addIssue({
        code: "custom",
        message: "Nhập ngày bắt đầu thực tế trước khi ghi thu/chi theo tháng.",
        path: ["actualStartDate"],
      });
    }
    const startMonth = values.actualStartDate.slice(0, 7);
    const endMonth = values.actualEndDate ? values.actualEndDate.slice(0, 7) : currentMonth;
    const seenMonths = new Set<string>();
    values.monthlyCash.forEach((row, index) => {
      if (!MONTH_PATTERN.test(row.month)) {
        ctx.addIssue({
          code: "custom",
          message: "Chọn tháng theo định dạng năm-tháng.",
          path: ["monthlyCash", index, "month"],
        });
      } else if (seenMonths.has(row.month)) {
        ctx.addIssue({
          code: "custom",
          message: "Mỗi tháng chỉ một dòng.",
          path: ["monthlyCash", index, "month"],
        });
      } else {
        seenMonths.add(row.month);
        if (values.actualStartDate && (row.month < startMonth || row.month > endMonth)) {
          ctx.addIssue({
            code: "custom",
            message: "Tháng phải nằm trong khoảng thực tế của giai đoạn.",
            path: ["monthlyCash", index, "month"],
          });
        }
      }
      for (const field of ["receivedAmount", "paidAmount"] as const) {
        if (row[field].length === 0) continue;
        const issue = checkMoneyInput(row[field], false);
        if (issue) {
          ctx.addIssue({
            code: "custom",
            message: MONEY_ISSUE_MESSAGE[issue],
            path: ["monthlyCash", index, field],
          });
        }
      }
      if (row.receivedAmount.length === 0 && row.paidAmount.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Nhập thực thu hoặc thực chi. Để 0 nếu đã xác định không phát sinh.",
          path: ["monthlyCash", index, "receivedAmount"],
        });
      }
    });
  });

export type PhaseFormValues = z.infer<typeof phaseSchema>;

export const PHASE_FORM_DEFAULTS: PhaseFormValues = {
  name: "",
  status: PROJECT_PHASE_STATUS.PLANNED,
  contractValue: "",
  revenue: "",
  actualCost: "",
  actualStartDate: "",
  actualEndDate: "",
  acceptedDate: "",
  monthlyCash: [],
};

export const PHASE_FORM_FIELD_MAP: Record<string, Path<PhaseFormValues>> = {
  Name: "name",
  Status: "status",
  ContractValue: "contractValue",
  Revenue: "revenue",
  ActualCost: "actualCost",
  ActualStartDate: "actualStartDate",
  ActualEndDate: "actualEndDate",
  AcceptedDate: "acceptedDate",
  MonthlyCash: "monthlyCash",
};

export const toPhaseFormValues = (phase: ProjectPhase): PhaseFormValues => ({
  name: phase.name,
  status: phase.status,
  contractValue: apiMoneyToInput(phase.contractValue ?? phase.latestFinance?.allocatedValue),
  revenue: apiMoneyToInput(phase.revenue ?? phase.latestFinance?.recognizedRevenueCumulative),
  actualCost: apiMoneyToInput(phase.actualCost ?? phase.latestFinance?.actualCostCumulative),
  actualStartDate: phase.actualStartDate ?? "",
  actualEndDate: phase.actualEndDate ?? "",
  acceptedDate: phase.acceptedDate ?? "",
  monthlyCash: (phase.monthlyCash ?? []).map((row) => ({
    month: row.month,
    receivedAmount: apiMoneyToInput(row.receivedAmount),
    paidAmount: apiMoneyToInput(row.paidAmount),
  })),
});

const toMonthlyCashWrite = (values: PhaseFormValues) =>
  values.monthlyCash.map((row) => ({
    month: row.month,
    receivedAmount: toOptionalApiNumber(row.receivedAmount),
    paidAmount: toOptionalApiNumber(row.paidAmount),
  }));

export const toPhaseWrite = (
  values: PhaseFormValues,
  expectedProjectRevision: number,
  options: { includeMoney: boolean; includeMonthlyCash: boolean },
): ProjectPhaseCreatePayload => {
  const payload: ProjectPhaseCreatePayload = {
    expectedProjectRevision,
    name: values.name.trim(),
    status: values.status,
    actualStartDate: emptyToNull(values.actualStartDate),
    actualEndDate: emptyToNull(values.actualEndDate),
    acceptedDate: emptyToNull(values.acceptedDate),
  };
  if (options.includeMoney) {
    payload.contractValue = toOptionalApiNumber(values.contractValue);
    payload.revenue = toOptionalApiNumber(values.revenue);
    payload.actualCost = toOptionalApiNumber(values.actualCost);
  }
  if (options.includeMonthlyCash) {
    payload.monthlyCash = toMonthlyCashWrite(values);
  }
  return payload;
};

export const toPhaseCreate = (
  values: PhaseFormValues,
  expectedProjectRevision: number,
): ProjectPhaseCreatePayload =>
  toPhaseWrite(values, expectedProjectRevision, {
    includeMoney: true,
    includeMonthlyCash: values.monthlyCash.length > 0,
  });

export const toPhaseUpdate = toPhaseCreate;

const PHASE_MONEY_FIELDS = [
  "budgetCost",
  "actualCostCumulative",
  "estimatedRemainingCost",
  "recognizedRevenueCumulative",
  "receivedAmountCumulative",
  "paidCostCumulative",
  "expectedPaymentAmount",
] as const;

export const phaseFinanceSchema = z
  .object({
    // Chuỗi YYYY-MM-DD so sánh được theo thứ tự chữ; BE từ chối ngày tương lai.
    reportDate: z
      .string()
      .min(1, "Vui lòng chọn ngày báo cáo.")
      .refine((d) => d <= todayInBusinessZone(), "Ngày báo cáo không được ở tương lai."),
    budgetCost: z.string().trim(),
    actualCostCumulative: z.string().trim(),
    estimatedRemainingCost: z.string().trim(),
    recognizedRevenueCumulative: z.string().trim(),
    receivedAmountCumulative: z.string().trim(),
    paidCostCumulative: z.string().trim(),
    expectedPaymentDate: optionalDate,
    expectedPaymentAmount: z.string().trim(),
    notes: z.string().trim().max(2000, "Ghi chú tối đa 2000 ký tự."),
  })
  .superRefine((values, ctx) => {
    refineMoneyFields(
      values,
      PHASE_MONEY_FIELDS.map((name) => ({ name, required: false })),
      ctx,
    );
    const hasDate = values.expectedPaymentDate.length > 0;
    const hasAmount = values.expectedPaymentAmount.length > 0;
    if (hasDate !== hasAmount) {
      ctx.addIssue({
        code: "custom",
        message: "Điền cả ngày và số tiền dự kiến thu, hoặc để trống cả hai.",
        path: [hasDate ? "expectedPaymentAmount" : "expectedPaymentDate"],
      });
    }
  });

export type PhaseFinanceFormValues = z.infer<typeof phaseFinanceSchema>;

export const PHASE_FINANCE_FORM_DEFAULTS: PhaseFinanceFormValues = {
  reportDate: "",
  budgetCost: "",
  actualCostCumulative: "",
  estimatedRemainingCost: "",
  recognizedRevenueCumulative: "",
  receivedAmountCumulative: "",
  paidCostCumulative: "",
  expectedPaymentDate: "",
  expectedPaymentAmount: "",
  notes: "",
};

export const PHASE_FINANCE_FORM_FIELD_MAP: Record<string, Path<PhaseFinanceFormValues>> = {
  ReportDate: "reportDate",
  BudgetCost: "budgetCost",
  ActualCostCumulative: "actualCostCumulative",
  EstimatedRemainingCost: "estimatedRemainingCost",
  RecognizedRevenueCumulative: "recognizedRevenueCumulative",
  ReceivedAmountCumulative: "receivedAmountCumulative",
  PaidCostCumulative: "paidCostCumulative",
  ExpectedPaymentDate: "expectedPaymentDate",
  ExpectedPaymentAmount: "expectedPaymentAmount",
  Notes: "notes",
};

export const toPhaseFinanceFormValues = (
  latest: ProjectPhaseFinance | null,
): PhaseFinanceFormValues => {
  // Bản chụp mới mặc định ngày hôm nay; người dùng chọn ngày cũ để ghi số cho tháng trước.
  if (!latest) return { ...PHASE_FINANCE_FORM_DEFAULTS, reportDate: todayInBusinessZone() };
  return {
    reportDate: todayInBusinessZone(),
    budgetCost: apiMoneyToInput(latest.budgetCost),
    actualCostCumulative: apiMoneyToInput(latest.actualCostCumulative),
    estimatedRemainingCost: apiMoneyToInput(latest.estimatedRemainingCost),
    recognizedRevenueCumulative: apiMoneyToInput(latest.recognizedRevenueCumulative),
    receivedAmountCumulative: apiMoneyToInput(latest.receivedAmountCumulative),
    paidCostCumulative: apiMoneyToInput(latest.paidCostCumulative),
    expectedPaymentDate: latest.expectedPaymentDate ?? "",
    expectedPaymentAmount: apiMoneyToInput(latest.expectedPaymentAmount),
    notes: "",
  };
};

/** Phân bổ và nghiệm thu lũy kế do BE quản lý nên không gửi trong cập nhật tài chính. */
export const toPhaseFinanceWrite = (
  values: PhaseFinanceFormValues,
  expectedProjectRevision: number,
): PhaseFinanceUpdatePayload => ({
  expectedProjectRevision,
  reportDate: values.reportDate,
  budgetCost: toOptionalApiNumber(values.budgetCost),
  actualCostCumulative: toOptionalApiNumber(values.actualCostCumulative),
  estimatedRemainingCost: toOptionalApiNumber(values.estimatedRemainingCost),
  recognizedRevenueCumulative: toOptionalApiNumber(values.recognizedRevenueCumulative),
  receivedAmountCumulative: toOptionalApiNumber(values.receivedAmountCumulative),
  paidCostCumulative: toOptionalApiNumber(values.paidCostCumulative),
  notes: emptyToNull(values.notes),
});

/** Ngày và số tiền dự kiến thu nằm trên Phase, không nằm trong observation tài chính. */
export const toPhaseExpectedPaymentWrite = (
  values: Pick<PhaseFinanceFormValues, "expectedPaymentDate" | "expectedPaymentAmount">,
  expectedProjectRevision: number,
): ProjectPhaseUpdatePayload => ({
  expectedProjectRevision,
  expectedPaymentDate: emptyToNull(values.expectedPaymentDate),
  expectedPaymentAmount: toOptionalApiNumber(values.expectedPaymentAmount),
});

export const cancelledPhaseFinanceSchema = z
  .object({
    allocatedValue: z.string().trim().min(1, "Vui lòng nhập phân bổ còn được công nhận."),
    notes: z
      .string()
      .trim()
      .min(1, "Vui lòng ghi lý do điều chỉnh.")
      .max(2000, "Ghi chú tối đa 2000 ký tự."),
  })
  .superRefine((values, ctx) => {
    refineMoneyFields(values, [{ name: "allocatedValue", required: true }], ctx);
  });

export type CancelledPhaseFinanceFormValues = z.infer<typeof cancelledPhaseFinanceSchema>;

/** Giữ nguyên phân bổ của các giai đoạn khác; chỉ thay giá trị của giai đoạn đã hủy. */
export const toCancelledPhaseAllocationWrite = (
  values: CancelledPhaseFinanceFormValues,
  options: {
    phaseId: number;
    expectedProjectRevision: number;
    existingItems: readonly PhaseAllocationItem[];
  },
): PhaseAllocationsWritePayload => {
  const others: PhaseAllocationWriteItem[] = options.existingItems
    .filter((item) => item.phaseId !== options.phaseId)
    .map((item) => ({
      phaseId: item.phaseId,
      allocatedValue: item.allocatedValue === null ? null : Number(item.allocatedValue),
    }));
  return {
    expectedProjectRevision: options.expectedProjectRevision,
    items: [
      ...others,
      {
        phaseId: options.phaseId,
        allocatedValue: toApiNumber(values.allocatedValue),
      },
    ],
    reason: values.notes.trim(),
  };
};

export const progressSchema = z.object({
  progressPercent: z
    .number()
    .min(0, "Tối thiểu 0%.")
    .max(100, "Tối đa 100%.")
    .refine((value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6, {
      message: "Tối đa 2 chữ số thập phân.",
    }),
  scheduleStatus: z.enum(PROJECT_SCHEDULE_LIST, "Vui lòng chọn trạng thái tiến độ."),
  summary: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tóm tắt.")
    .max(4000, "Tóm tắt tối đa 4000 ký tự."),
  blockers: z.string().trim().max(4000, "Vướng mắc tối đa 4000 ký tự."),
});

export type ProgressFormValues = z.infer<typeof progressSchema>;

export const PROGRESS_FORM_DEFAULTS: ProgressFormValues = {
  progressPercent: 0,
  scheduleStatus: "NOT_ASSESSED",
  summary: "",
  blockers: "",
};

/** Điền sẵn phần trăm/trạng thái hiện tại; tóm tắt và vướng mắc để trống cho báo cáo mới. */
export const toProgressFormValues = (
  project: Pick<ProjectDetail, "progressPercent" | "scheduleStatus">,
): ProgressFormValues => ({
  progressPercent: project.progressPercent,
  scheduleStatus: project.scheduleStatus,
  summary: "",
  blockers: "",
});

export const toProgressWrite = (
  values: ProgressFormValues,
  expectedProjectRevision: number,
): ProjectProgressWritePayload => ({
  expectedProjectRevision,
  reportDate: todayInBusinessZone(),
  progressPercent: Math.round(values.progressPercent * 100) / 100,
  scheduleStatus: values.scheduleStatus,
  summary: values.summary.trim(),
  blockers: emptyToNull(values.blockers),
});

export const canDeletePhase = (phase: ProjectPhase): boolean => {
  const hasMoney =
    phase.contractValue != null ||
    phase.revenue != null ||
    phase.actualCost != null ||
    phase.receivedAmount != null ||
    phase.paidAmount != null ||
    (phase.monthlyCash?.length ?? 0) > 0 ||
    phase.latestFinance != null;
  return (
    phase.status === PROJECT_PHASE_STATUS.PLANNED &&
    (phase.progressPercent == null || phase.progressPercent === 0) &&
    phase.actualStartDate === null &&
    phase.actualEndDate === null &&
    phase.acceptedDate === null &&
    !hasMoney
  );
};
