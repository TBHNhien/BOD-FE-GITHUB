import { z } from "zod";

export const PRODUCT_DOCUMENT_TYPES = ["INTRODUCTION", "CONTRACT_TEMPLATE"] as const;
export const PRODUCT_DOCUMENT_ACCEPT =
  ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.png,.jpg,.jpeg,.webp,.gif,.svg";
export const PRODUCT_DOCUMENT_DEFAULTS = {
  type: "INTRODUCTION" as (typeof PRODUCT_DOCUMENT_TYPES)[number],
  displayName: "",
  documentDate: "",
  notes: "",
  allowAiRead: true,
};
export type ProductDocumentFormValues = typeof PRODUCT_DOCUMENT_DEFAULTS;
export const makeProductDocumentSchema = (messages: {
  nameRequired: string;
  nameTooLong: string;
  notesTooLong: string;
}) =>
  z.object({
    type: z.enum(PRODUCT_DOCUMENT_TYPES),
    displayName: z.string().trim().min(1, messages.nameRequired).max(255, messages.nameTooLong),
    documentDate: z.string(),
    notes: z.string().max(2000, messages.notesTooLong),
    allowAiRead: z.boolean(),
  });
export const productDocumentFileError = (
  file: Pick<File, "name" | "size">,
): "fileInvalidType" | "fileTooLarge" | "fileNameTooLong" | null => {
  if (!PRODUCT_DOCUMENT_ACCEPT.split(",").some((ext) => file.name.toLowerCase().endsWith(ext)))
    return "fileInvalidType";
  if (file.size > 20 * 1024 * 1024) return "fileTooLarge";
  if (file.name.length > 255) return "fileNameTooLong";
  return null;
};
