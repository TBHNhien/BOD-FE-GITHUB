import { z } from "zod";
import { msg } from "@/shared/utils/message.utils";
import type { WorkflowProcess } from "../types/workflow.type";

const text = (max: number, label: string) =>
  z.string().trim().max(max, msg("validation.common.maxLength", { label, max }));

export const createWorkflowSchema = z.object({
  customerName: text(200, "validation.approvalWorkflows.customerName").min(
    1,
    "validation.approvalWorkflows.enterTheCustomerName",
  ),
  title: text(200, "validation.approvalWorkflows.proposalName").min(
    1,
    "validation.approvalWorkflows.enterTheProposalName",
  ),
});
export type CreateWorkflowValues = z.infer<typeof createWorkflowSchema>;

export const proposalSchema = z.object({
  receivedDate: z.string().min(1, "validation.approvalWorkflows.selectTheReceivedDate"),
  contactPerson: text(200, "validation.approvalWorkflows.contactPerson"),
  requirement: text(4000, "validation.approvalWorkflows.proposalContent"),
  owner: text(200, "validation.approvalWorkflows.personInCharge"),
});
export type ProposalFormValues = z.infer<typeof proposalSchema>;

export const documentsSchema = z.object({
  documents: z.array(
    z.object({
      name: text(200, "validation.approvalWorkflows.documentName").min(
        1,
        "validation.approvalWorkflows.enterTheDocumentName",
      ),
      status: z.enum(["draft", "final"]),
    }),
  ),
});
export type DocumentsFormValues = z.infer<typeof documentsSchema>;

export const quotationSchema = z.object({
  items: z.array(
    z.object({
      name: text(200, "validation.approvalWorkflows.itemName").min(
        1,
        "validation.approvalWorkflows.enterTheItemName",
      ),
      category: z.enum([
        "PERSONNEL",
        "INFRASTRUCTURE_CLOUD",
        "EQUIPMENT_IOT",
        "OPERATIONS",
        "OTHER",
      ]),
      amount: z
        .number("validation.approvalWorkflows.enterAnAmount")
        .min(0, "validation.approvalWorkflows.amountCannotBeNegative"),
    }),
  ),
  sentDate: z.string(),
  validDays: z
    .number("validation.approvalWorkflows.enterTheNumberOfDays")
    .int("validation.approvalWorkflows.mustBeAWholeNumber")
    .min(1, "validation.approvalWorkflows.atLeast1Day")
    .max(365),
});
export type QuotationFormValues = z.infer<typeof quotationSchema>;

export const contractSchema = z.object({
  contractNo: text(100, "validation.approvalWorkflows.contractNumber"),
  signedDate: z.string(),
  approvalStatus: z.enum(["draft", "pending", "approved", "rejected"]),
  approver: text(200, "validation.approvalWorkflows.approver"),
});
export type ContractFormValues = z.infer<typeof contractSchema>;

export const deploymentSchema = z
  .object({
    projectName: text(200, "validation.approvalWorkflows.projectName"),
    manager: text(200, "validation.approvalWorkflows.projectManager"),
    startDate: z.string(),
    plannedEndDate: z.string(),
  })
  .refine((v) => !v.startDate || !v.plannedEndDate || v.plannedEndDate >= v.startDate, {
    path: ["plannedEndDate"],
    message: "validation.approvalWorkflows.theEndDateCannotBeBeforeThe",
  });
export type DeploymentFormValues = z.infer<typeof deploymentSchema>;

export const toProposalValues = (p: WorkflowProcess): ProposalFormValues => ({ ...p.proposal });
export const toDocumentsValues = (p: WorkflowProcess): DocumentsFormValues => ({
  documents: p.documents.map((d) => ({ ...d })),
});
export const toQuotationValues = (p: WorkflowProcess): QuotationFormValues => ({
  items: p.quotation.items.map((i) => ({ ...i })),
  sentDate: p.quotation.sentDate,
  validDays: p.quotation.validDays,
});
export const toContractValues = (p: WorkflowProcess): ContractFormValues => ({ ...p.contract });
export const toDeploymentValues = (p: WorkflowProcess): DeploymentFormValues => ({
  ...p.deployment,
});
