import type { Path } from "react-hook-form";
import { z } from "zod";
import { commissionPercentSchema, commissionPercentToApi } from "@/shared/utils/commission.utils";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import {
  PHASE_PAYMENT_STATUS_NONE,
  PROJECT_CONTRACT_STATUS_LIST,
  PROJECT_LIFECYCLE_LIST,
  PROJECT_PHASE_FINANCE_MODE,
  PROJECT_PHASE_PAYMENT_STATUS_LIST,
  PROJECT_PHASE_STATUS,
  PROJECT_PHASE_STATUS_LIST,
  PROJECT_SCHEDULE_LIST,
} from "../constants/project.constants";
import {
  apiMoneyToInput,
  checkMoneyInput,
  inputMoneyToApi,
  type MoneyInputIssue,
} from "../utils/project.money";
import {
  type ProjectContract,
  type ProjectContractWritePayload,
  type ProjectCreatePayload,
  type ProjectDetail,
  type ProjectPhase,
  type ProjectPhaseCreatePayload,
  type ProjectPhaseUpdatePayload,
  type ProjectProgressWritePayload,
  type ProjectResourcesPayload,
  type ProjectUpdatePayload,
} from "../types/project.type";

const optionalDate = z.string();

const MONEY_ISSUE_MESSAGE: Record<MoneyInputIssue, string> = {
  invalid: "validation.dataEntry.invalidAmount",
  negative: "validation.projects.cannotBeNegative",
  precision: "validation.projects.atMost17IntegerDigitsAnd2",
};

/** Key form của một vai trò: tiền tố `r` để RHF không hiểu `resources.12` là chỉ số mảng. */
export const resourceFormKey = (resourceRoleId: number): string => `r${resourceRoleId}`;

const resourceRowSchema = z.object({
  quantity: z
    .number("validation.projects.enterAQuantity")
    .int("validation.projects.headcountMustBeAWholeNumber")
    .min(0, "validation.projects.headcountCannotBeNegative"),
  /** `null` = theo đơn giá cấu hình của vai trò (tự cập nhật khi Admin đổi giá). */
  unitCostOverride: z
    .number("validation.approvalWorkflows.enterAnAmount")
    .min(0, "validation.approvalWorkflows.amountCannotBeNegative")
    .nullish(),
  /** Giữ ghi chú đã lưu để PUT thay toàn bộ không xoá mất (form chưa cho sửa). */
  notes: z.string().nullish(),
});

export type ProjectResourceRowValues = z.infer<typeof resourceRowSchema>;

/** `resources.items` của GET detail → map `r{id}` → dòng form; dòng cũ chưa có `resourceRoleId` bị bỏ qua. */
export const toProjectResourcesForm = (
  resources: ProjectDetail["resources"],
): Record<string, ProjectResourceRowValues> => {
  const next: Record<string, ProjectResourceRowValues> = {};
  for (const item of resources?.items ?? []) {
    if (typeof item.resourceRoleId !== "number") continue;
    const quantity = item.quantity ?? item.count;
    next[resourceFormKey(item.resourceRoleId)] = {
      quantity:
        typeof quantity === "number" && Number.isFinite(quantity) ? Math.max(0, quantity) : 0,
      unitCostOverride: typeof item.unitCostOverride === "number" ? item.unitCostOverride : null,
      notes: item.notes ?? null,
    };
  }
  return next;
};

export const LEGACY_MULTI_INDUSTRY = "__multi__";

export const projectSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "validation.projects.projectNameMustBeAtLeast3")
      .max(200, "validation.projects.projectNameMustBeAtMost200"),
    description: z
      .string()
      .trim()
      .max(2000, "validation.documents.descriptionMustBeAtMost2000Characters"),
    customerPartnerId: z.string(),
    managerUserId: z.string(),
    // Dự án cũ nhiều lĩnh vực vẫn lưu được: không đổi ô này thì không gửi `industryIds` (BE giữ nguyên).
    industryId: z.string(),
    contactIds: z
      .array(z.number().int().positive())
      .refine(
        (ids) => new Set(ids).size === ids.length,
        "validation.projects.theContactListCannotContainDuplicates",
      ),
    salesUserIds: z.array(z.number().int().positive()),
    /** Chỉ chứa vai trò đã gán hoặc người dùng đã nhập; vai trò chưa nhập coi như 0 người. */
    resources: z.record(z.string(), resourceRowSchema),
    architectureType: z
      .string()
      .trim()
      .max(100, "validation.projects.architectureMustBeAtMost100Characters"),
    technologyStack: z
      .string()
      .trim()
      .max(1000, "validation.projects.technologyMustBeAtMost1000Characters"),
    objective: z
      .string()
      .trim()
      .max(2000, "validation.projects.objectiveMustBeAtMost2000Characters"),
    businessValue: z
      .string()
      .trim()
      .max(2000, "validation.projects.deliveredValueMustBeAtMost2000"),
    headcount: z
      .number()
      .int("validation.projects.headcountMustBeAWholeNumber")
      .min(0, "validation.projects.headcountCannotBeNegative"),
    estimatedManMonths: z.number().min(0, "validation.projects.manMonthCannotBeNegative"),
    startDate: optionalDate,
    plannedEndDate: optionalDate,
    plannedAcceptanceDate: optionalDate,
    actualEndDate: optionalDate,
    /** Hoa hồng chi một lần khi khởi động; `""` = chưa nhập. */
    commissionAmount: z
      .string()
      .trim()
      .superRefine((value, ctx) => {
        const issue = value === "" ? null : checkMoneyInput(value, false);
        if (issue) ctx.addIssue({ code: "custom", message: MONEY_ISSUE_MESSAGE[issue] });
      }),
    /** % hoa hồng trên giá trị hợp đồng chưa thuế; số tiền ở trên mới là số tính chi phí. */
    commissionPercent: commissionPercentSchema,
    progressMethod: z
      .string()
      .trim()
      .min(1, "validation.projects.selectAProgressMethod")
      .max(50, "validation.projects.progressMethodMustBeAtMost50"),
    delayWarningDays: z
      .number()
      .int("validation.projects.warningDaysMustBeAWholeNumber")
      .min(0, "validation.projects.cannotBeNegative"),
    notificationEnabled: z.boolean(),
    status: z.enum(PROJECT_LIFECYCLE_LIST, "validation.projects.selectTheProjectStatus"),
    /** Chỉ dùng khi mở khóa ACCEPTED/CANCELLED — không gửi trong PUT project. */
    statusChangeReason: z
      .string()
      .trim()
      .max(2000, "validation.projects.reasonMustBeAtMost2000Characters"),
  })
  .refine((data) => data.contactIds.length === 0 || Number(data.customerPartnerId) > 0, {
    message: "validation.projects.selectTheProjectSCustomerBeforeLinking",
    path: ["contactIds"],
  })
  .refine(
    (data) => !data.startDate || !data.plannedEndDate || data.plannedEndDate >= data.startDate,
    {
      message: "validation.projects.theExpectedEndDateMustBeOn",
      path: ["plannedEndDate"],
    },
  )
  .refine(
    (data) =>
      !data.startDate ||
      !data.plannedAcceptanceDate ||
      data.plannedAcceptanceDate >= data.startDate,
    {
      message: "validation.projects.theExpectedAcceptanceDateMustBeOn",
      path: ["plannedAcceptanceDate"],
    },
  )
  .refine((data) => !(Number(data.commissionAmount) > 0) || Boolean(data.startDate), {
    message: "validation.projects.enterTheKickoffDateSoTheCommission",
    path: ["startDate"],
  });

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const PROJECT_FORM_DEFAULTS: ProjectFormValues = {
  name: "",
  description: "",
  customerPartnerId: "none",
  managerUserId: "none",
  industryId: "none",
  contactIds: [],
  salesUserIds: [],
  resources: {},
  architectureType: "none",
  technologyStack: "",
  objective: "",
  businessValue: "",
  headcount: 1,
  estimatedManMonths: 1,
  startDate: "",
  plannedEndDate: "",
  plannedAcceptanceDate: "",
  actualEndDate: "",
  commissionAmount: "",
  commissionPercent: "",
  progressMethod: "MANUAL",
  delayWarningDays: 7,
  notificationEnabled: true,
  status: "PLANNED",
  statusChangeReason: "",
};

export const PROJECT_FORM_FIELD_MAP: Record<string, Path<ProjectFormValues>> = {
  Name: "name",
  Description: "description",
  CustomerPartnerId: "customerPartnerId",
  ManagerUserId: "managerUserId",
  ContactIds: "contactIds",
  contactIds: "contactIds",
  IndustryIds: "industryId",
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
  CommissionAmount: "commissionAmount",
  CommissionPercent: "commissionPercent",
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

/** Chỉ gửi vai trò có số lượng > 0 — BE thay toàn bộ danh sách, vai trò không gửi bị gỡ khỏi dự án. */
const resourcesOf = (values: ProjectFormValues): ProjectResourcesPayload => ({
  items: Object.entries(values.resources)
    .filter(([, row]) => row.quantity > 0)
    .map(([key, row]) => ({
      resourceRoleId: Number(key.slice(1)),
      quantity: row.quantity,
      // Không dùng đơn giá riêng: mọi vai trò theo Chi phí mặc định ở Cấu Hình Nhân Sự Cho Dự Án.
      unitCostOverride: null,
      notes: row.notes ?? null,
    })),
});

/**
 * Dự án cũ chỉ có nhân sự dạng cột (`resourceRoleId = null`) mà form chưa map được vai trò nào
 * (không tải được danh mục): bỏ `resources` để BE giữ nguyên, tránh `items: []` xoá số liệu cũ.
 */
const updateResourcesOf = (
  values: ProjectFormValues,
  current: ProjectDetail,
): { resources?: ProjectResourcesPayload } => {
  const items = current.resources?.items ?? [];
  const onlyLegacy =
    items.length > 0 && items.every((item) => typeof item.resourceRoleId !== "number");
  if (onlyLegacy && Object.values(values.resources).every((row) => row.quantity === 0)) return {};
  return { resources: resourcesOf(values) };
};

/** `includeIndustries = false` (mục Chuyển đổi số ẩn ô lĩnh vực): bỏ field để BE giữ nguyên, không gửi `[]` làm xoá. */
export interface ProjectWriteOptions {
  includeIndustries?: boolean;
}

const industryFormValueOf = (industries: readonly { id: number }[]) => {
  if (industries.length === 0) return "none";
  if (industries.length === 1) return String(industries[0].id);
  return LEGACY_MULTI_INDUSTRY;
};

/**
 * Sửa (có `current`): chỉ gửi `industryIds` / `contactIds`
 * khi người dùng đổi so với bản đang lưu, để không xoá nhầm (VD dự án cũ nhiều lĩnh vực → không gửi `[]`).
 * Tạo mới (không có `current`): gửi đủ.
 */
const profileFieldsOf = (
  values: ProjectFormValues,
  options: ProjectWriteOptions = {},
  current?: ProjectDetail,
) => {
  const industryChanged = !current || values.industryId !== industryFormValueOf(current.industries);
  const currentContactIds = new Set((current?.contacts ?? []).map((contact) => contact.id));
  const contactsChanged =
    !current ||
    values.contactIds.length !== currentContactIds.size ||
    values.contactIds.some((id) => !currentContactIds.has(id));
  const commissionChanged = values.commissionAmount !== apiMoneyToInput(current?.commissionAmount);
  // BE từ chối trường lạ (400): chỉ gửi % khi BE đã trả `commissionPercent` trong chi tiết dự án.
  const percentSupported = current?.commissionPercent !== undefined;
  const commissionPercent = commissionPercentToApi(values.commissionPercent);
  const percentChanged = commissionPercent !== (current?.commissionPercent ?? null);
  return {
    name: values.name,
    description: emptyToNull(values.description),
    managerUserId: values.managerUserId === "none" ? null : Number(values.managerUserId),
    ...(options.includeIndustries === false ||
    !industryChanged ||
    values.industryId === LEGACY_MULTI_INDUSTRY
      ? {}
      : {
          industryIds:
            values.industryId === "none" || !values.industryId ? [] : [Number(values.industryId)],
        }),
    ...(contactsChanged ? { contactIds: values.contactIds } : {}),
    architectureType:
      values.architectureType === "none" ? null : emptyToNull(values.architectureType),
    technologyStack: values.technologyStack.trim(),
    objective: emptyToNull(values.objective),
    businessValue: values.businessValue.trim(),
    startDate: emptyToNull(values.startDate),
    plannedEndDate: emptyToNull(values.plannedEndDate),
    plannedAcceptanceDate: emptyToNull(values.plannedAcceptanceDate),
    actualEndDate: emptyToNull(values.actualEndDate),
    ...(commissionChanged
      ? {
          commissionAmount:
            values.commissionAmount === ""
              ? null
              : Number(inputMoneyToApi(values.commissionAmount) ?? "0"),
        }
      : {}),
    ...(percentSupported && (commissionChanged || percentChanged) ? { commissionPercent } : {}),
  };
};

export const toProjectFormValues = (record: ProjectDetail): ProjectFormValues => ({
  name: record.name,
  description: record.description ?? "",
  customerPartnerId: record.customerPartnerId ? String(record.customerPartnerId) : "none",
  managerUserId: record.managerUserId ? String(record.managerUserId) : "none",
  industryId: industryFormValueOf(record.industries),
  contactIds: (record.contacts ?? []).map((contact) => contact.id),
  architectureType: record.architectureType || "none",
  technologyStack: record.technologyStack ?? "",
  objective: record.objective ?? "",
  businessValue: record.businessValue ?? "",
  headcount: record.headcount ?? 0,
  estimatedManMonths: record.estimatedManMonths ?? 0,
  startDate: record.startDate ?? "",
  plannedEndDate: record.plannedEndDate ?? "",
  plannedAcceptanceDate: record.plannedAcceptanceDate ?? "",
  actualEndDate: record.actualEndDate ?? "",
  commissionAmount: apiMoneyToInput(record.commissionAmount),
  commissionPercent: String(record.commissionPercent ?? ""),
  progressMethod: record.configuration?.progressMethod || PROJECT_FORM_DEFAULTS.progressMethod,
  delayWarningDays:
    record.configuration?.delayWarningDays ?? PROJECT_FORM_DEFAULTS.delayWarningDays,
  notificationEnabled:
    record.configuration?.notificationEnabled ?? PROJECT_FORM_DEFAULTS.notificationEnabled,
  status: record.status,
  statusChangeReason: "",
  salesUserIds: record.salesUserIds ?? [],
  resources: toProjectResourcesForm(record.resources),
});

export const toProjectCreate = (
  values: ProjectFormValues,
  options?: ProjectWriteOptions,
): ProjectCreatePayload => ({
  ...profileFieldsOf(values, options),
  // Form tạo mới không có ô Kỹ thuật / Giá trị: chưa nhập thì gửi null (không phải "").
  technologyStack: emptyToNull(values.technologyStack),
  businessValue: emptyToNull(values.businessValue),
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

/** PUT luôn gửi customerPartnerId (kể cả đổi / gỡ khách hàng chính). */
export const toProjectUpdate = (
  values: ProjectFormValues,
  current: ProjectDetail,
  expectedProjectRevision: number,
  options?: ProjectWriteOptions,
): ProjectUpdatePayload => ({
  ...profileFieldsOf(values, options, current),
  expectedProjectRevision,
  customerPartnerId:
    values.customerPartnerId === "none" || !values.customerPartnerId.trim()
      ? null
      : Number(values.customerPartnerId),
  salesUserIds: values.salesUserIds,
  ...updateResourcesOf(values, current),
});

/** @deprecated Dùng toProjectCreate / toProjectUpdate. */
export const toProjectUpsert = toProjectCreate;

const refineMoneyFields = <T extends Record<string, string>>(
  values: T,
  fields: readonly { name: keyof T & string; required: boolean }[],
  ctx: z.RefinementCtx,
) => {
  for (const { name, required } of fields) {
    const input = values[name];
    if (input.length === 0) {
      if (required) {
        ctx.addIssue({
          code: "custom",
          message: "validation.projects.enterAnAmount",
          path: [name],
        });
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
      .min(1, "validation.projects.enterTheContractNumber")
      .max(100, "validation.projects.contractNumberMustBeAtMost100"),
    name: z
      .string()
      .trim()
      .min(1, "validation.projects.enterTheContractName")
      .max(200, "validation.projects.contractNameMustBeAtMost200"),
    description: z
      .string()
      .trim()
      .max(2000, "validation.documents.descriptionMustBeAtMost2000Characters"),
    contractValue: z.string().trim(),
    taxAmount: z.string().trim(),
    currency: z
      .string()
      .trim()
      .toUpperCase()
      .length(3, "validation.projects.theCurrencyCodeHas3Letters")
      .regex(/^[A-Z]{3}$/, "validation.projects.theCurrencyCodeHas3Letters"),
    status: z.enum(PROJECT_CONTRACT_STATUS_LIST, "validation.projects.selectTheContractStatus"),
    signedDate: optionalDate,
    effectiveDate: optionalDate,
    expiryDate: optionalDate,
    paymentTerms: z.string().trim().max(2000, "validation.projects.paymentTermsMustBeAtMost2000"),
    notes: z.string().trim().max(2000, "validation.projects.noteMustBeAtMost2000Characters"),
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
        message: "validation.projects.theSigningDateIsRequiredForThis",
        path: ["signedDate"],
      });
    }
    if (values.status === "EFFECTIVE" && !values.effectiveDate) {
      ctx.addIssue({
        code: "custom",
        message: "validation.projects.theEffectiveDateIsRequiredWhenThe",
        path: ["effectiveDate"],
      });
    }
    if (values.signedDate && values.effectiveDate && values.effectiveDate < values.signedDate) {
      ctx.addIssue({
        code: "custom",
        message: "validation.projects.theEffectiveDateMustBeOnOr",
        path: ["effectiveDate"],
      });
    }
    const expiryAnchor = values.effectiveDate || values.signedDate;
    if (values.expiryDate && expiryAnchor && values.expiryDate < expiryAnchor) {
      ctx.addIssue({
        code: "custom",
        message: "validation.projects.theExpiryDateMustBeOnOr",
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
  status: values.status,
  signedDate: emptyToNull(values.signedDate),
  effectiveDate: emptyToNull(values.effectiveDate),
  expiryDate: emptyToNull(values.expiryDate),
  paymentTerms: emptyToNull(values.paymentTerms),
  notes: emptyToNull(values.notes),
});

const phaseMoneyField = z.string().trim();

export const phaseSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "validation.projects.enterThePhaseName")
      .max(200, "validation.projects.phaseNameMustBeAtMost200"),
    status: z.enum(PROJECT_PHASE_STATUS_LIST, "validation.projects.selectThePhaseStatus"),
    paymentStatus: z.enum([PHASE_PAYMENT_STATUS_NONE, ...PROJECT_PHASE_PAYMENT_STATUS_LIST]),
    contractValue: phaseMoneyField,
    receivedAmount: phaseMoneyField,
    notes: z.string().trim().max(2000, "validation.projects.noteMustBeAtMost2000Characters"),
    actualStartDate: optionalDate,
    actualEndDate: optionalDate,
    actualAcceptanceDate: optionalDate,
    acceptedDate: optionalDate,
  })
  .superRefine((values, ctx) => {
    refineMoneyFields(
      { contractValue: values.contractValue, receivedAmount: values.receivedAmount },
      [
        { name: "contractValue", required: false },
        { name: "receivedAmount", required: false },
      ],
      ctx,
    );
    // Ngày nghiệm thu và ngày nhận tiền độc lập nhau, chỉ không được sau hôm nay (giờ Việt Nam).
    const today = todayInBusinessZone();
    if (values.actualAcceptanceDate > today) {
      ctx.addIssue({
        code: "custom",
        message: "validation.projects.theAcceptanceDateCannotBeAfterToday",
        path: ["actualAcceptanceDate"],
      });
    }
    if (values.acceptedDate > today) {
      ctx.addIssue({
        code: "custom",
        message: "validation.projects.thePaymentReceivedDateCannotBeAfter",
        path: ["acceptedDate"],
      });
    }
    // Ngày bắt đầu/kết thúc chỉ để tham khảo.
    if (
      values.actualStartDate &&
      values.actualEndDate &&
      values.actualEndDate < values.actualStartDate
    ) {
      ctx.addIssue({
        code: "custom",
        message: "validation.projects.theEndDateMustBeOnOr",
        path: ["actualEndDate"],
      });
    }
  });

export type PhaseFormValues = z.infer<typeof phaseSchema>;

export const PHASE_FORM_DEFAULTS: PhaseFormValues = {
  name: "",
  status: PROJECT_PHASE_STATUS.NOT_ACCEPTED,
  paymentStatus: PHASE_PAYMENT_STATUS_NONE,
  contractValue: "",
  receivedAmount: "",
  notes: "",
  actualStartDate: "",
  actualEndDate: "",
  actualAcceptanceDate: "",
  acceptedDate: "",
};

export const PHASE_FORM_FIELD_MAP: Record<string, Path<PhaseFormValues>> = {
  Name: "name",
  Status: "status",
  PaymentStatus: "paymentStatus",
  ContractValue: "contractValue",
  ReceivedAmount: "receivedAmount",
  Notes: "notes",
  ActualStartDate: "actualStartDate",
  ActualEndDate: "actualEndDate",
  ActualAcceptanceDate: "actualAcceptanceDate",
  AcceptedDate: "acceptedDate",
};

/** Nút "Sao chép từ hợp đồng": chỉ lấy các ô hợp đồng có dữ liệu, ô trống không ghi đè giai đoạn. */
export const contractToPhaseValues = (contract: ProjectContract): Partial<PhaseFormValues> => {
  const values: Partial<PhaseFormValues> = {
    name: contract.name,
    contractValue: apiMoneyToInput(contract.contractValue),
    actualStartDate: contract.effectiveDate ?? contract.signedDate ?? "",
    actualEndDate: contract.expiryDate ?? "",
  };
  return Object.fromEntries(Object.entries(values).filter(([, value]) => value !== ""));
};

export const isLegacyPhase = (phase: Pick<ProjectPhase, "financeMode"> | null): boolean =>
  phase?.financeMode === PROJECT_PHASE_FINANCE_MODE.LEGACY;

export const toPhaseFormValues = (phase: ProjectPhase): PhaseFormValues => ({
  name: phase.name,
  status: phase.status,
  paymentStatus: phase.paymentStatus ?? PHASE_PAYMENT_STATUS_NONE,
  contractValue: apiMoneyToInput(phase.contractValue ?? phase.latestFinance?.allocatedValue),
  // Phase legacy: không điền sẵn doanh thu/thực thu cũ (có thể gồm VAT). Người dùng tự xác nhận số mới.
  receivedAmount: isLegacyPhase(phase) ? "" : apiMoneyToInput(phase.receivedAmount),
  notes: phase.notes ?? "",
  actualStartDate: phase.actualStartDate ?? "",
  actualEndDate: phase.actualEndDate ?? "",
  actualAcceptanceDate: phase.actualAcceptanceDate ?? "",
  acceptedDate: phase.acceptedDate ?? "",
});

/**
 * Tạo giai đoạn. Thực thu để trống thì BỎ field (chưa xác nhận số tiền, không tự gửi 0).
 * `acceptedDate` là ngày nhận tiền nên cần `Project.FinanceUpdate` như các ô tiền.
 */
export const toPhaseCreate = (
  values: PhaseFormValues,
  expectedProjectRevision: number,
  options: { includeMoney: boolean },
): ProjectPhaseCreatePayload => {
  const payload: ProjectPhaseCreatePayload = {
    expectedProjectRevision,
    name: values.name.trim(),
    status: values.status,
    actualStartDate: emptyToNull(values.actualStartDate),
    actualEndDate: emptyToNull(values.actualEndDate),
    actualAcceptanceDate: emptyToNull(values.actualAcceptanceDate),
    notes: emptyToNull(values.notes),
  };
  if (options.includeMoney) {
    payload.contractValue = toOptionalApiNumber(values.contractValue);
    if (values.acceptedDate) payload.acceptedDate = values.acceptedDate;
    if (values.receivedAmount) payload.receivedAmount = toOptionalApiNumber(values.receivedAmount);
  }
  return payload;
};

/**
 * Sửa giai đoạn: chỉ gửi ô người dùng đã sửa. Bỏ field = giữ nguyên, `null` = xoá.
 * Gửi thừa `acceptedDate` / `receivedAmount` làm BE đòi quyền tài chính và ghi thêm bản ghi thực thu.
 */
export const toPhaseUpdate = (
  values: PhaseFormValues,
  dirtyFields: Partial<Record<keyof PhaseFormValues, boolean>>,
  expectedProjectRevision: number,
  options: { includeMoney: boolean },
): ProjectPhaseUpdatePayload => {
  const payload: ProjectPhaseUpdatePayload = { expectedProjectRevision };
  if (dirtyFields.name) payload.name = values.name.trim();
  if (dirtyFields.status) payload.status = values.status;
  if (dirtyFields.actualStartDate) payload.actualStartDate = emptyToNull(values.actualStartDate);
  if (dirtyFields.actualEndDate) payload.actualEndDate = emptyToNull(values.actualEndDate);
  if (dirtyFields.actualAcceptanceDate) {
    payload.actualAcceptanceDate = emptyToNull(values.actualAcceptanceDate);
  }
  if (dirtyFields.acceptedDate) payload.acceptedDate = emptyToNull(values.acceptedDate);
  if (dirtyFields.notes) payload.notes = emptyToNull(values.notes);
  if (options.includeMoney) {
    if (dirtyFields.contractValue) {
      payload.contractValue = toOptionalApiNumber(values.contractValue);
    }
    if (dirtyFields.receivedAmount) {
      payload.receivedAmount = toOptionalApiNumber(values.receivedAmount);
    }
  }
  return payload;
};

const isValidOptionalPercent = (value: string): boolean => {
  if (value === "") return true;
  if (!/^\d{1,3}([.,]\d{1,2})?$/.test(value)) return false;
  return Number(value.replace(",", ".")) <= 100;
};

export const progressSchema = z.object({
  progressPercent: z
    .number()
    .min(0, "validation.projects.atLeast0")
    .max(100, "validation.projects.atMost100")
    .refine((value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6, {
      message: "validation.projects.atMost2DecimalPlaces",
    }),
  /** Để trống = chưa có kế hoạch (gửi null, không phải 0). */
  plannedProgressPercent: z.string().trim().refine(isValidOptionalPercent, {
    message: "validation.projects.enterFrom0To100AtMost",
  }),
  scheduleStatus: z.enum(PROJECT_SCHEDULE_LIST, "validation.projects.selectTheProgressStatus"),
  summary: z.string().trim().max(4000, "validation.projects.summaryMustBeAtMost4000Characters"),
  blockers: z.string().trim().max(4000, "validation.projects.issuesMustBeAtMost4000Characters"),
});

export type ProgressFormValues = z.infer<typeof progressSchema>;

export const PROGRESS_FORM_DEFAULTS: ProgressFormValues = {
  progressPercent: 0,
  plannedProgressPercent: "",
  scheduleStatus: "NOT_ASSESSED",
  summary: "",
  blockers: "",
};

/** Điền sẵn phần trăm/trạng thái hiện tại; tóm tắt và vướng mắc để trống cho báo cáo mới. */
export const toProgressFormValues = (
  project: Pick<ProjectDetail, "progressPercent" | "scheduleStatus">,
): ProgressFormValues => ({
  progressPercent: project.progressPercent,
  plannedProgressPercent: "",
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
  plannedProgressPercent:
    values.plannedProgressPercent === ""
      ? null
      : Math.round(Number(values.plannedProgressPercent.replace(",", ".")) * 100) / 100,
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
    phase.latestFinance != null;
  return (
    (phase.status === PROJECT_PHASE_STATUS.NOT_ACCEPTED ||
      phase.status === PROJECT_PHASE_STATUS.PLANNED) &&
    (phase.progressPercent == null || phase.progressPercent === 0) &&
    phase.actualStartDate === null &&
    phase.actualEndDate === null &&
    phase.actualAcceptanceDate == null &&
    phase.acceptedDate === null &&
    !hasMoney
  );
};
