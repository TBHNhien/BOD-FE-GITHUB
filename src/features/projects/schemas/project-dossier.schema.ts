import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  AcceptanceSignPayload,
  AcceptanceWritePayload,
  AddendumSignPayload,
  AddendumWritePayload,
  PhaseAllocationsData,
  PhaseAllocationsWritePayload,
  ProjectAcceptance,
  ProjectAddendum,
  ProjectAddendumListItem,
  ProjectContractCorrectionPayload,
  SowConfirmPayload,
  SowCreatePayload,
  SowVersion,
  SowVersionCreatePayload,
  SowVersionWriteFields,
} from "../types/project-dossier.type";
import type { ProjectContract } from "../types/project.type";
import { apiMoneyToInput, inputMoneyToApi } from "../utils/project.money";

/** Shape-only — mọi ràng buộc nghiệp vụ do BE trả về (map qua fieldMapping). */
const emptyToNull = (value: string): string | null => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const toApiNumber = (input: string): number => Number(inputMoneyToApi(input) ?? "0");

export const SOW_CONFIRMATION_METHODS = ["SIGNED_DOCUMENT", "EMAIL", "OTHER"] as const;

/**
 * Form dùng chung cho ghi nhận ký HĐ / PL / BBNT và xác nhận SoW.
 * Với SoW (`mode="confirm"`): `signedDate` = `confirmationDate`, `documentSignedDate` = `signedDate` của BE
 * (chỉ khi phương thức `SIGNED_DOCUMENT`).
 */
export const signDocumentSchema = z.object({
  signedDate: z.string(),
  effectiveDate: z.string(),
  missingSignedCopyReason: z.string(),
  confirmationMethod: z.enum(SOW_CONFIRMATION_METHODS),
  confirmationDescription: z.string(),
  documentSignedDate: z.string(),
});

export type SignDocumentFormValues = z.infer<typeof signDocumentSchema>;

export const SIGN_DOCUMENT_FIELD_MAP: Record<string, Path<SignDocumentFormValues>> = {
  SignedDate: "signedDate",
  EffectiveDate: "effectiveDate",
  MissingSignedCopyReason: "missingSignedCopyReason",
};

export const SOW_CONFIRM_FIELD_MAP: Record<string, Path<SignDocumentFormValues>> = {
  ConfirmationDate: "signedDate",
  SignedDate: "documentSignedDate",
  ConfirmationMethod: "confirmationMethod",
  ConfirmationDescription: "confirmationDescription",
  MissingSignedCopyReason: "missingSignedCopyReason",
};

export const toSignDocumentDefaults = (
  today: string,
  effectiveDate = "",
): SignDocumentFormValues => ({
  signedDate: today,
  effectiveDate,
  missingSignedCopyReason: "",
  confirmationMethod: "SIGNED_DOCUMENT",
  confirmationDescription: "",
  documentSignedDate: today,
});

export const toAddendumSignPayload = (
  values: SignDocumentFormValues,
  expectedProjectRevision: number,
  extras: Pick<
    AddendumSignPayload,
    "reason" | "allocations" | "reopenPhaseIds" | "reopenProject"
  > = {},
): AddendumSignPayload => ({
  expectedProjectRevision,
  signedDate: values.signedDate,
  missingSignedCopyReason: emptyToNull(values.missingSignedCopyReason),
  ...extras,
});

export const toSowConfirmPayload = (
  values: SignDocumentFormValues,
  expectedProjectRevision: number,
): SowConfirmPayload => ({
  expectedProjectRevision,
  confirmationMethod: values.confirmationMethod,
  confirmationDate: values.signedDate,
  confirmationDescription: emptyToNull(values.confirmationDescription),
  signedDate:
    values.confirmationMethod === "SIGNED_DOCUMENT" ? emptyToNull(values.documentSignedDate) : null,
  missingSignedCopyReason: emptyToNull(values.missingSignedCopyReason),
});

export const toAcceptanceSignPayload = (
  values: SignDocumentFormValues,
  expectedProjectRevision: number,
): AcceptanceSignPayload => ({
  expectedProjectRevision,
  signedDate: values.signedDate,
  missingSignedCopyReason: values.missingSignedCopyReason || null,
});

export const documentUploadSchema = z.object({
  fileRole: z.enum(["DRAFT", "SIGNED_COPY", "CONFIRMATION_EVIDENCE", "SUPPORTING"]),
  caption: z.string(),
});

export type DocumentUploadFormValues = z.infer<typeof documentUploadSchema>;

export const DOCUMENT_UPLOAD_DEFAULTS: DocumentUploadFormValues = {
  fileRole: "SUPPORTING",
  caption: "",
};

export const DOCUMENT_UPLOAD_FIELD_MAP: Record<string, Path<DocumentUploadFormValues>> = {
  FileRole: "fileRole",
  Caption: "caption",
};

export const transitionReasonRequiredSchema = z.object({
  reason: z.string(),
});

export const transitionReasonOptionalSchema = z.object({
  reason: z.string(),
});

export type TransitionReasonFormValues = z.infer<typeof transitionReasonRequiredSchema>;

export const TRANSITION_REASON_DEFAULTS: TransitionReasonFormValues = { reason: "" };

export const TRANSITION_REASON_FIELD_MAP: Record<string, Path<TransitionReasonFormValues>> = {
  Reason: "reason",
};

export const contractCorrectionSchema = z.object({
  reason: z.string(),
  contractNumber: z.string(),
  name: z.string(),
  contractValue: z.string(),
  taxAmount: z.string(),
  signedDate: z.string(),
  effectiveDate: z.string(),
  expiryDate: z.string(),
  paymentTerms: z.string(),
  ourSignerName: z.string(),
  ourSignerTitle: z.string(),
  customerSignerName: z.string(),
  customerSignerTitle: z.string(),
});

export type ContractCorrectionFormValues = z.infer<typeof contractCorrectionSchema>;

export const CONTRACT_CORRECTION_FIELD_MAP: Record<string, Path<ContractCorrectionFormValues>> = {
  Reason: "reason",
  ContractNumber: "contractNumber",
  Name: "name",
  ContractValue: "contractValue",
  TaxAmount: "taxAmount",
  SignedDate: "signedDate",
  EffectiveDate: "effectiveDate",
  ExpiryDate: "expiryDate",
  PaymentTerms: "paymentTerms",
  OurSignerName: "ourSignerName",
  OurSignerTitle: "ourSignerTitle",
  CustomerSignerName: "customerSignerName",
  CustomerSignerTitle: "customerSignerTitle",
};

export const toContractCorrectionDefaults = (
  contract: ProjectContract,
): ContractCorrectionFormValues => ({
  reason: "",
  contractNumber: contract.contractNumber,
  name: contract.name,
  contractValue: apiMoneyToInput(contract.baselineContractValue ?? contract.contractValue),
  taxAmount: apiMoneyToInput(contract.taxAmount),
  signedDate: contract.signedDate ?? "",
  effectiveDate: contract.effectiveDate ?? "",
  expiryDate: contract.expiryDate ?? "",
  paymentTerms: contract.paymentTerms ?? "",
  ourSignerName: contract.ourSignerName ?? "",
  ourSignerTitle: contract.ourSignerTitle ?? "",
  customerSignerName: contract.customerSignerName ?? "",
  customerSignerTitle: contract.customerSignerTitle ?? "",
});

/** Các trường (trừ `reason`) khác với giá trị gốc của hợp đồng. */
export const changedContractCorrectionFields = (
  values: Partial<ContractCorrectionFormValues>,
  original: ContractCorrectionFormValues,
): (keyof ContractCorrectionFormValues)[] =>
  (Object.keys(original) as (keyof ContractCorrectionFormValues)[]).filter(
    (key) => key !== "reason" && (values[key] ?? "").trim() !== original[key].trim(),
  );

/** Chỉ gửi các trường thực sự thay đổi cùng `reason`; trường xoá trống gửi `null`. */
export const toContractCorrectionWrite = (
  values: ContractCorrectionFormValues,
  original: ContractCorrectionFormValues,
  expectedProjectRevision: number,
): ProjectContractCorrectionPayload => {
  const changed = new Set(changedContractCorrectionFields(values, original));
  const payload: ProjectContractCorrectionPayload = {
    expectedProjectRevision,
    reason: values.reason.trim(),
  };
  if (changed.has("contractNumber")) payload.contractNumber = values.contractNumber.trim();
  if (changed.has("name")) payload.name = values.name.trim();
  if (changed.has("contractValue")) payload.contractValue = toApiNumber(values.contractValue);
  if (changed.has("taxAmount")) {
    payload.taxAmount = values.taxAmount ? toApiNumber(values.taxAmount) : null;
  }
  if (changed.has("signedDate")) payload.signedDate = emptyToNull(values.signedDate);
  if (changed.has("effectiveDate")) payload.effectiveDate = emptyToNull(values.effectiveDate);
  if (changed.has("expiryDate")) payload.expiryDate = emptyToNull(values.expiryDate);
  if (changed.has("paymentTerms")) payload.paymentTerms = emptyToNull(values.paymentTerms);
  if (changed.has("ourSignerName")) payload.ourSignerName = emptyToNull(values.ourSignerName);
  if (changed.has("ourSignerTitle")) payload.ourSignerTitle = emptyToNull(values.ourSignerTitle);
  if (changed.has("customerSignerName")) {
    payload.customerSignerName = emptyToNull(values.customerSignerName);
  }
  if (changed.has("customerSignerTitle")) {
    payload.customerSignerTitle = emptyToNull(values.customerSignerTitle);
  }
  return payload;
};

export const allocationsSchema = z.object({
  items: z.array(
    z.object({
      phaseId: z.number(),
      allocatedValue: z.string(),
    }),
  ),
  reason: z.string(),
});

export type AllocationsFormValues = z.infer<typeof allocationsSchema>;

export const ALLOCATIONS_FORM_DEFAULTS: AllocationsFormValues = { items: [], reason: "" };

export const toAllocationsFormValues = (data: PhaseAllocationsData): AllocationsFormValues => ({
  items: [...data.items]
    .sort((a, b) => (a.sequence ?? a.phaseId) - (b.sequence ?? b.phaseId))
    .map((item) => ({
      phaseId: item.phaseId,
      allocatedValue: apiMoneyToInput(
        item.allocatedValue === null || item.allocatedValue === undefined
          ? null
          : String(item.allocatedValue),
      ),
    })),
  reason: "",
});

export const toAllocationsWrite = (
  values: AllocationsFormValues,
  expectedProjectRevision: number,
): PhaseAllocationsWritePayload => ({
  expectedProjectRevision,
  items: values.items.map((item) => ({
    phaseId: item.phaseId,
    allocatedValue: item.allocatedValue.trim() ? toApiNumber(item.allocatedValue) : null,
  })),
  reason: emptyToNull(values.reason),
});

export const addendumSchema = z.object({
  number: z.string(),
  name: z.string(),
  changeSummary: z.string(),
  summary: z.string(),
  affectsValue: z.boolean(),
  valueDelta: z.string(),
  effectiveDate: z.string(),
  newExpiryDate: z.string(),
});

export type AddendumFormValues = z.infer<typeof addendumSchema>;

export const ADDENDUM_FORM_DEFAULTS: AddendumFormValues = {
  number: "",
  name: "",
  changeSummary: "",
  summary: "",
  affectsValue: true,
  valueDelta: "",
  effectiveDate: "",
  newExpiryDate: "",
};

export const ADDENDUM_FORM_FIELD_MAP: Record<string, Path<AddendumFormValues>> = {
  Number: "number",
  AddendumNumber: "number",
  Name: "name",
  Title: "name",
  ChangeSummary: "changeSummary",
  Description: "changeSummary",
  Summary: "summary",
  Reason: "summary",
  ValueDelta: "valueDelta",
  EffectiveDate: "effectiveDate",
  NewExpiryDate: "newExpiryDate",
  AffectsValue: "affectsValue",
};

export const addendumDisplayName = (
  addendum: Pick<ProjectAddendumListItem, "name" | "title">,
): string => addendum.name?.trim() || addendum.title?.trim() || "";

export const addendumDisplayNumber = (
  addendum: Pick<ProjectAddendumListItem, "number" | "addendumNumber">,
): string => addendum.number?.trim() || addendum.addendumNumber?.trim() || "";

export const toAddendumFormValues = (addendum: ProjectAddendum): AddendumFormValues => {
  const delta = apiMoneyToInput(addendum.valueDelta);
  const affectsValue = addendum.affectsValue ?? (delta.length > 0 && Number(delta) !== 0);
  return {
    number: addendumDisplayNumber(addendum),
    name: addendumDisplayName(addendum),
    changeSummary: addendum.changeSummary ?? addendum.description ?? "",
    summary: addendum.summary ?? addendum.reason ?? "",
    affectsValue,
    valueDelta: delta,
    effectiveDate: addendum.effectiveDate ?? "",
    newExpiryDate: addendum.newExpiryDate ?? "",
  };
};

export const toAddendumWrite = (
  values: AddendumFormValues,
  expectedProjectRevision: number,
): AddendumWritePayload => {
  const newExpiryDate = emptyToNull(values.newExpiryDate);
  const affectsSchedule = newExpiryDate !== null;
  return {
    expectedProjectRevision,
    number: values.number.trim(),
    name: values.name.trim(),
    summary: emptyToNull(values.summary),
    affectsScope: false,
    affectsValue: values.affectsValue,
    affectsTax: false,
    affectsSchedule,
    affectsPaymentTerms: false,
    affectsOther: false,
    changeSummary: emptyToNull(values.changeSummary),
    valueDelta: values.affectsValue ? toApiNumber(values.valueDelta) : 0,
    taxDelta: null,
    effectiveDate: values.effectiveDate.trim(),
    newExpiryDate,
    affectedScope: "WHOLE_PROJECT",
    phases: [],
  };
};

export const SOW_NO_BASIS_ADDENDUM = "none";

/**
 * Nội dung một version SoW (BE §8.2). Shape-only — BE kiểm tra bắt buộc/độ dài/phase khi lưu và xác nhận.
 * `number` chỉ dùng khi tạo SoW gốc; `phaseNotes` giữ ghi chú Phase đã có để PATCH không làm mất.
 */
export const sowVersionSchema = z.object({
  name: z.string(),
  summary: z.string(),
  scopeText: z.string(),
  deliverablesText: z.string(),
  acceptanceCriteriaText: z.string(),
  outOfScopeText: z.string(),
  customerResponsibilitiesText: z.string(),
  plannedStartDate: z.string(),
  plannedEndDate: z.string(),
  basisAddendumId: z.string(),
  phaseIds: z.array(z.number()),
  phaseNotes: z.record(z.string(), z.string()),
});

export type SowVersionFormValues = z.infer<typeof sowVersionSchema>;

export const sowSchema = sowVersionSchema.extend({
  number: z.string(),
});

export type SowFormValues = z.infer<typeof sowSchema>;

export const SOW_VERSION_FORM_DEFAULTS: SowVersionFormValues = {
  name: "",
  summary: "",
  scopeText: "",
  deliverablesText: "",
  acceptanceCriteriaText: "",
  outOfScopeText: "",
  customerResponsibilitiesText: "",
  plannedStartDate: "",
  plannedEndDate: "",
  basisAddendumId: SOW_NO_BASIS_ADDENDUM,
  phaseIds: [],
  phaseNotes: {},
};

export const SOW_FORM_DEFAULTS: SowFormValues = {
  number: "",
  ...SOW_VERSION_FORM_DEFAULTS,
};

export const SOW_VERSION_FORM_FIELD_MAP: Record<string, Path<SowVersionFormValues>> = {
  Name: "name",
  Summary: "summary",
  ScopeText: "scopeText",
  DeliverablesText: "deliverablesText",
  AcceptanceCriteriaText: "acceptanceCriteriaText",
  OutOfScopeText: "outOfScopeText",
  CustomerResponsibilitiesText: "customerResponsibilitiesText",
  PlannedStartDate: "plannedStartDate",
  PlannedEndDate: "plannedEndDate",
  BasisAddendumId: "basisAddendumId",
  Phases: "phaseIds",
};

export const SOW_FORM_FIELD_MAP: Record<string, Path<SowFormValues>> = {
  Number: "number",
  ...SOW_VERSION_FORM_FIELD_MAP,
};

export const toSowVersionFormValues = (version: SowVersion): SowVersionFormValues => {
  const phases = version.phases ?? [];
  return {
    name: version.name ?? "",
    summary: version.summary ?? "",
    scopeText: version.scopeText ?? "",
    deliverablesText: version.deliverablesText ?? "",
    acceptanceCriteriaText: version.acceptanceCriteriaText ?? "",
    outOfScopeText: version.outOfScopeText ?? "",
    customerResponsibilitiesText: version.customerResponsibilitiesText ?? "",
    plannedStartDate: version.plannedStartDate ?? "",
    plannedEndDate: version.plannedEndDate ?? "",
    basisAddendumId:
      version.basisAddendumId === null || version.basisAddendumId === undefined
        ? SOW_NO_BASIS_ADDENDUM
        : String(version.basisAddendumId),
    phaseIds: phases.map((phase) => phase.phaseId),
    phaseNotes: Object.fromEntries(
      phases.flatMap((phase) => (phase.notes ? [[String(phase.phaseId), phase.notes]] : [])),
    ),
  };
};

export const toSowVersionFields = (values: SowVersionFormValues): SowVersionWriteFields => ({
  name: values.name.trim(),
  summary: emptyToNull(values.summary),
  scopeText: values.scopeText.trim(),
  deliverablesText: values.deliverablesText.trim(),
  acceptanceCriteriaText: values.acceptanceCriteriaText.trim(),
  outOfScopeText: emptyToNull(values.outOfScopeText),
  customerResponsibilitiesText: emptyToNull(values.customerResponsibilitiesText),
  plannedStartDate: emptyToNull(values.plannedStartDate),
  plannedEndDate: emptyToNull(values.plannedEndDate),
  basisAddendumId:
    values.basisAddendumId === SOW_NO_BASIS_ADDENDUM ? null : Number(values.basisAddendumId),
  phases: values.phaseIds.map((phaseId) => {
    const notes = emptyToNull(values.phaseNotes[String(phaseId)] ?? "");
    return notes === null ? { phaseId } : { phaseId, notes };
  }),
});

/** Tạo SoW gốc: bỏ `number` khi để trống để BE tự sinh `SOW-xx`. */
export const toSowCreate = (
  values: SowFormValues,
  expectedProjectRevision: number,
): SowCreatePayload => {
  const number = values.number.trim();
  return {
    expectedProjectRevision,
    ...(number.length > 0 ? { number } : {}),
    ...toSowVersionFields(values),
  };
};

export const toSowVersionCreate = (
  values: SowVersionFormValues,
  expectedProjectRevision: number,
): SowVersionCreatePayload => ({
  expectedProjectRevision,
  ...toSowVersionFields(values),
});

/* ------------------------------- Biên bản nghiệm thu ------------------------------- */

export const acceptanceSchema = z.object({
  number: z.string(),
  name: z.string(),
  acceptanceDate: z.string(),
  resultSummary: z.string(),
  basisAddendumIds: z.array(z.number()),
  phases: z.array(
    z.object({
      phaseId: z.string(),
      acceptedContent: z.string(),
      valueKind: z.enum(["MONETARY", "TECHNICAL_ONLY"]),
      acceptedValue: z.string(),
      completesPhaseScope: z.boolean(),
      remainingIssues: z.string(),
      issueDueDate: z.string(),
      sowVersionIds: z.array(z.number()),
    }),
  ),
});

export type AcceptanceFormValues = z.infer<typeof acceptanceSchema>;

export const EMPTY_ACCEPTANCE_LINE: AcceptanceFormValues["phases"][number] = {
  phaseId: "",
  acceptedContent: "",
  valueKind: "MONETARY",
  acceptedValue: "",
  completesPhaseScope: false,
  remainingIssues: "",
  issueDueDate: "",
  sowVersionIds: [],
};

export const ACCEPTANCE_FORM_DEFAULTS: AcceptanceFormValues = {
  number: "",
  name: "",
  acceptanceDate: "",
  resultSummary: "",
  basisAddendumIds: [],
  phases: [EMPTY_ACCEPTANCE_LINE],
};

export const ACCEPTANCE_FORM_FIELD_MAP: Record<string, Path<AcceptanceFormValues>> = {
  Number: "number",
  Name: "name",
  AcceptanceDate: "acceptanceDate",
  ResultSummary: "resultSummary",
  BasisAddendumIds: "basisAddendumIds",
};

export const toAcceptanceFormValues = (acceptance: ProjectAcceptance): AcceptanceFormValues => ({
  number: acceptance.number,
  name: acceptance.name,
  acceptanceDate: acceptance.acceptanceDate ?? "",
  resultSummary: acceptance.resultSummary ?? "",
  basisAddendumIds: acceptance.basisAddendumIds ?? [],
  phases:
    acceptance.phases.length > 0
      ? acceptance.phases.map((line) => ({
          phaseId: String(line.phaseId),
          acceptedContent: line.acceptedContent ?? "",
          valueKind: line.valueKind,
          acceptedValue: apiMoneyToInput(
            line.acceptedValue === null || line.acceptedValue === undefined
              ? null
              : String(line.acceptedValue),
          ),
          completesPhaseScope: line.completesPhaseScope,
          remainingIssues: line.remainingIssues ?? "",
          issueDueDate: line.issueDueDate ?? "",
          sowVersionIds: line.sowVersionIds ?? [],
        }))
      : ACCEPTANCE_FORM_DEFAULTS.phases,
});

export const toAcceptanceWrite = (
  values: AcceptanceFormValues,
  expectedProjectRevision: number,
): AcceptanceWritePayload => ({
  expectedProjectRevision,
  number: values.number.trim(),
  name: values.name.trim(),
  acceptanceDate: emptyToNull(values.acceptanceDate),
  resultSummary: emptyToNull(values.resultSummary),
  basisAddendumIds: [...values.basisAddendumIds],
  phases: values.phases.map((line) => ({
    phaseId: Number(line.phaseId),
    acceptedContent: line.acceptedContent.trim(),
    valueKind: line.valueKind,
    acceptedValue: line.valueKind === "TECHNICAL_ONLY" ? null : toApiNumber(line.acceptedValue),
    completesPhaseScope: line.completesPhaseScope,
    remainingIssues: emptyToNull(line.remainingIssues),
    issueDueDate: emptyToNull(line.issueDueDate),
    sowVersionIds: [...line.sowVersionIds],
  })),
});

export const phaseAcceptSchema = z.object({
  acceptanceId: z.string(),
});

export type PhaseAcceptFormValues = z.infer<typeof phaseAcceptSchema>;

export const PHASE_ACCEPT_FIELD_MAP: Record<string, Path<PhaseAcceptFormValues>> = {
  AcceptanceId: "acceptanceId",
};
