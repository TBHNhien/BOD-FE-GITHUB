import type { Path } from "react-hook-form";
import { z } from "zod";
import { CODE_PATTERN } from "@/shared/config/input-pattern";
import { billionToVndString } from "@/shared/utils/vnd-money";
import { PROJECT_SCHEDULE_LIST } from "../constants/project.constants";
import type {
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
      .min(3, "Mã dự án tối thiểu 3 ký tự.")
      .max(100, "Mã dự án tối đa 100 ký tự.")
      .regex(CODE_PATTERN, "Mã dự án chỉ gồm chữ in hoa, số, dấu gạch ngang hoặc gạch dưới."),
    name: z
      .string()
      .trim()
      .min(3, "Tên dự án tối thiểu 3 ký tự.")
      .max(200, "Tên dự án tối đa 200 ký tự."),
    description: z.string().trim().max(4000, "Mô tả tối đa 4000 ký tự."),
    managerUserId: z.string(),
    industryIds: z.array(z.number().int().positive()),
    architectureType: z.string().trim().max(100, "Kiến trúc tối đa 100 ký tự."),
    technologyStack: z.string().trim().max(500, "Công nghệ tối đa 500 ký tự."),
    objective: z.string().trim().max(4000, "Mục tiêu tối đa 4000 ký tự."),
    businessValue: z.string().trim().max(4000, "Giá trị mang lại tối đa 4000 ký tự."),
    headcount: z.number().int("Số nhân sự phải là số nguyên.").min(0, "Số nhân sự không được âm."),
    estimatedManMonths: z.number().min(0, "Man-month không được âm."),
    startDate: z.string().min(1, "Vui lòng chọn ngày khởi động."),
    plannedEndDate: optionalDate,
    plannedAcceptanceDate: optionalDate,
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
  progressMethod: record.configuration?.progressMethod || PROJECT_FORM_DEFAULTS.progressMethod,
  delayWarningDays:
    record.configuration?.delayWarningDays ?? PROJECT_FORM_DEFAULTS.delayWarningDays,
  notificationEnabled:
    record.configuration?.notificationEnabled ?? PROJECT_FORM_DEFAULTS.notificationEnabled,
});

export const toProjectUpsert = (values: ProjectFormValues): ProjectUpsertPayload => ({
  code: values.code,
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
  actualEndDate: null,
  configuration: {
    progressMethod: values.progressMethod.trim(),
    delayWarningDays: values.delayWarningDays,
    notificationEnabled: values.notificationEnabled,
  },
});

export const financeSchema = z.object({
  contractRevenue: z.number().min(0, "Doanh thu không được âm."),
  budgetCost: z.number().min(0, "Chi phí dự toán không được âm."),
  actualCostCumulative: z.number().min(0, "Chi phí thực tế không được âm."),
  forecastPnL: z.number(),
  notes: z.string().trim().max(2000, "Ghi chú tối đa 2000 ký tự."),
});

export type FinanceFormValues = z.infer<typeof financeSchema>;

export const FINANCE_FORM_DEFAULTS: FinanceFormValues = {
  contractRevenue: 0,
  budgetCost: 0,
  actualCostCumulative: 0,
  forecastPnL: 0,
  notes: "",
};

export const toFinanceWrite = (values: FinanceFormValues): ProjectFinanceWritePayload => ({
  contractRevenue: billionToVndString(values.contractRevenue),
  budgetCost: billionToVndString(values.budgetCost),
  actualCostCumulative: billionToVndString(values.actualCostCumulative),
  forecastPnL: billionToVndString(values.forecastPnL),
  currency: "VND",
  notes: emptyToNull(values.notes),
});

export const progressSchema = z.object({
  progressPercent: z.number().min(0, "Tối thiểu 0%.").max(100, "Tối đa 100%."),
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

export const toProgressWrite = (values: ProgressFormValues): ProjectProgressWritePayload => ({
  progressPercent: Math.round(values.progressPercent * 100) / 100,
  scheduleStatus: values.scheduleStatus,
  summary: values.summary.trim(),
  blockers: emptyToNull(values.blockers),
});
