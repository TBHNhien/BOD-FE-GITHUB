import type { Path } from "react-hook-form";
import { z } from "zod";
import { CODE_PATTERN } from "@/shared/config/input-pattern";
import { PROJECT_SCHEDULE_LIST } from "../constants/project.constants";
import {
  apiMoneyToInput,
  checkMoneyInput,
  DEFAULT_CURRENCY,
  inputMoneyToApi,
  type MoneyInputIssue,
} from "../utils/project.money";
import type {
  LatestFinanceSummary,
  ProjectDetail,
  ProjectFinanceWritePayload,
  ProjectProgressWritePayload,
  ProjectUpsertPayload,
} from "../types/project.type";

const optionalDate = z.string();

export const projectSchema = z
  .object({
    code: z
      .string()
      .trim()
      .toUpperCase()
      .max(100, "Mã dự án tối đa 100 ký tự.")
      .refine(
        (value) => value === "" || (value.length >= 3 && CODE_PATTERN.test(value)),
        "Mã dự án chỉ gồm chữ in hoa, số, dấu gạch ngang hoặc gạch dưới (tối thiểu 3 ký tự).",
      ),
    name: z
      .string()
      .trim()
      .min(3, "Tên dự án tối thiểu 3 ký tự.")
      .max(200, "Tên dự án tối đa 200 ký tự."),
    description: z.string().trim().max(2000, "Mô tả tối đa 2000 ký tự."),
    managerUserId: z.string(),
    industryIds: z.array(z.number().int().positive()),
    architectureType: z.string().trim().max(100, "Kiến trúc tối đa 100 ký tự."),
    technologyStack: z.string().trim().max(1000, "Công nghệ tối đa 1000 ký tự."),
    objective: z.string().trim().max(2000, "Mục tiêu tối đa 2000 ký tự."),
    businessValue: z.string().trim().max(2000, "Giá trị mang lại tối đa 2000 ký tự."),
    headcount: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
    estimatedManMonths: z.number().min(0, "Man-month không được âm."),
    startDate: z.string().min(1, "Vui lòng chọn ngày khởi động."),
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
  })
  .refine((data) => !data.plannedEndDate || data.plannedEndDate >= data.startDate, {
    message: "Ngày kết thúc dự kiến phải lớn hơn hoặc bằng ngày khởi động.",
    path: ["plannedEndDate"],
  })
  .refine((data) => !data.plannedAcceptanceDate || data.plannedAcceptanceDate >= data.startDate, {
    message: "Ngày nghiệm thu dự kiến phải lớn hơn hoặc bằng ngày khởi động.",
    path: ["plannedAcceptanceDate"],
  });

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const PROJECT_FORM_DEFAULTS: ProjectFormValues = {
  code: "",
  name: "",
  description: "",
  managerUserId: "none",
  industryIds: [],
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
};

export const PROJECT_FORM_FIELD_MAP: Record<string, Path<ProjectFormValues>> = {
  Code: "code",
  Name: "name",
  Description: "description",
  ManagerUserId: "managerUserId",
  IndustryIds: "industryIds",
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
};

const emptyToNull = (value: string): string | null => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const toProjectFormValues = (record: ProjectDetail): ProjectFormValues => ({
  code: record.code,
  name: record.name,
  description: record.description ?? "",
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
});

export const toProjectUpsert = (values: ProjectFormValues): ProjectUpsertPayload => ({
  name: values.name,
  description: emptyToNull(values.description),
  managerUserId: values.managerUserId === "none" ? null : Number(values.managerUserId),
  industryIds: values.industryIds,
  architectureType: values.architectureType.trim(),
  technologyStack: values.technologyStack.trim(),
  objective: values.objective.trim(),
  businessValue: values.businessValue.trim(),
  headcount: values.headcount,
  estimatedManMonths: values.estimatedManMonths,
  startDate: values.startDate,
  plannedEndDate: emptyToNull(values.plannedEndDate),
  plannedAcceptanceDate: emptyToNull(values.plannedAcceptanceDate),
  actualEndDate: emptyToNull(values.actualEndDate),
  configuration: {
    progressMethod: values.progressMethod.trim(),
    delayWarningDays: values.delayWarningDays,
    notificationEnabled: values.notificationEnabled,
  },
});

const MONEY_ISSUE_MESSAGE: Record<MoneyInputIssue, string> = {
  invalid: "Số tiền không hợp lệ.",
  negative: "Không được âm.",
  precision: "Tối đa 17 chữ số phần nguyên và 2 chữ số thập phân.",
};

const REQUIRED_MONEY_FIELDS = ["contractRevenue", "budgetCost", "actualCostCumulative"] as const;

export const financeSchema = z
  .object({
    contractRevenue: z.string().trim().min(1, "Vui lòng nhập doanh thu hợp đồng."),
    budgetCost: z.string().trim().min(1, "Vui lòng nhập chi phí dự toán."),
    actualCostCumulative: z.string().trim().min(1, "Vui lòng nhập chi phí thực tế lũy kế."),
    forecastPnL: z.string().trim(),
    currency: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z]{3}$/, "Loại tiền gồm 3 chữ cái, ví dụ VND."),
    notes: z.string().trim().max(2000, "Ghi chú tối đa 2000 ký tự."),
  })
  .superRefine((values, ctx) => {
    const fields = [
      ...REQUIRED_MONEY_FIELDS.map((name) => ({ name, allowNegative: false })),
      { name: "forecastPnL" as const, allowNegative: true },
    ];
    for (const { name, allowNegative } of fields) {
      const input = values[name];
      if (input.length === 0) continue;
      const issue = checkMoneyInput(input, allowNegative);
      if (issue)
        ctx.addIssue({ code: "custom", message: MONEY_ISSUE_MESSAGE[issue], path: [name] });
    }
  });

export type FinanceFormValues = z.infer<typeof financeSchema>;

export const FINANCE_FORM_DEFAULTS: FinanceFormValues = {
  contractRevenue: "",
  budgetCost: "",
  actualCostCumulative: "",
  forecastPnL: "",
  currency: DEFAULT_CURRENCY,
  notes: "",
};

/** Điền sẵn từ snapshot mới nhất; ghi chú luôn để trống cho lần ghi mới. */
export const toFinanceFormValues = (latest: LatestFinanceSummary | null): FinanceFormValues => {
  if (!latest) return FINANCE_FORM_DEFAULTS;
  const currency = latest.currency || DEFAULT_CURRENCY;
  return {
    contractRevenue: apiMoneyToInput(latest.contractRevenue),
    budgetCost: apiMoneyToInput(latest.budgetCost),
    actualCostCumulative: apiMoneyToInput(latest.actualCostCumulative),
    forecastPnL: apiMoneyToInput(latest.forecastPnL),
    currency,
    notes: "",
  };
};

const toApiMoney = (input: string): string => inputMoneyToApi(input) ?? "0";

export const toFinanceWrite = (values: FinanceFormValues): ProjectFinanceWritePayload => ({
  contractRevenue: toApiMoney(values.contractRevenue),
  budgetCost: toApiMoney(values.budgetCost),
  actualCostCumulative: toApiMoney(values.actualCostCumulative),
  forecastPnL: values.forecastPnL.length > 0 ? toApiMoney(values.forecastPnL) : null,
  currency: values.currency,
  notes: emptyToNull(values.notes),
});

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

export const toProgressWrite = (values: ProgressFormValues): ProjectProgressWritePayload => ({
  progressPercent: Math.round(values.progressPercent * 100) / 100,
  scheduleStatus: values.scheduleStatus,
  summary: values.summary.trim(),
  blockers: emptyToNull(values.blockers),
});
