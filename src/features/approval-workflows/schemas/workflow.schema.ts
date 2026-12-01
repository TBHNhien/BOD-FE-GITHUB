import { z } from "zod";
import type { WorkflowProcess } from "../types/workflow.type";

const text = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} tối đa ${max.toLocaleString("vi-VN")} ký tự.`);

export const createWorkflowSchema = z.object({
  customerName: text(200, "Tên khách hàng").min(1, "Vui lòng nhập tên khách hàng."),
  title: text(200, "Tên đề xuất").min(1, "Vui lòng nhập tên đề xuất."),
});
export type CreateWorkflowValues = z.infer<typeof createWorkflowSchema>;

export const proposalSchema = z.object({
  receivedDate: z.string().min(1, "Vui lòng chọn ngày tiếp nhận."),
  contactPerson: text(200, "Người liên hệ"),
  requirement: text(4000, "Nội dung đề xuất"),
  owner: text(200, "Người phụ trách"),
});
export type ProposalFormValues = z.infer<typeof proposalSchema>;

export const documentsSchema = z.object({
  documents: z.array(
    z.object({
      name: text(200, "Tên tài liệu").min(1, "Nhập tên tài liệu."),
      status: z.enum(["draft", "final"]),
    }),
  ),
});
export type DocumentsFormValues = z.infer<typeof documentsSchema>;

export const quotationSchema = z.object({
  items: z.array(
    z.object({
      name: text(200, "Tên hạng mục").min(1, "Nhập tên hạng mục."),
      category: z.enum([
        "PERSONNEL",
        "INFRASTRUCTURE_CLOUD",
        "EQUIPMENT_IOT",
        "OPERATIONS",
        "OTHER",
      ]),
      amount: z.number("Nhập số tiền.").min(0, "Số tiền không được âm."),
    }),
  ),
  sentDate: z.string(),
  validDays: z
    .number("Nhập số ngày.")
    .int("Phải là số nguyên.")
    .min(1, "Tối thiểu 1 ngày.")
    .max(365),
});
export type QuotationFormValues = z.infer<typeof quotationSchema>;

export const contractSchema = z.object({
  contractNo: text(100, "Số hợp đồng"),
  signedDate: z.string(),
  approvalStatus: z.enum(["draft", "pending", "approved", "rejected"]),
  approver: text(200, "Người duyệt"),
});
export type ContractFormValues = z.infer<typeof contractSchema>;

export const deploymentSchema = z
  .object({
    projectName: text(200, "Tên dự án"),
    manager: text(200, "Quản lý dự án"),
    startDate: z.string(),
    plannedEndDate: z.string(),
  })
  .refine((v) => !v.startDate || !v.plannedEndDate || v.plannedEndDate >= v.startDate, {
    path: ["plannedEndDate"],
    message: "Ngày kết thúc không được trước ngày bắt đầu.",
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
