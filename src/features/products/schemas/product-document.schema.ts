import { z } from "zod";

export const PRODUCT_DOCUMENT_TYPES = ["INTRODUCTION", "CONTRACT_TEMPLATE"] as const;
export const PRODUCT_DOCUMENT_ACCEPT =
  ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.png,.jpg,.jpeg,.webp,.gif,.svg";
export interface ProductCompanyDocumentDraft {
  companyDocumentId: number;
  title: string;
  fileName: string;
}
export const PRODUCT_DOCUMENT_DEFAULTS = {
  type: "INTRODUCTION" as (typeof PRODUCT_DOCUMENT_TYPES)[number],
  displayName: "",
  documentDate: "",
  notes: "",
  allowAiRead: true,
  items: [] as ProductCompanyDocumentDraft[],
};
export type ProductDocumentFormValues = typeof PRODUCT_DOCUMENT_DEFAULTS;
export const makeProductDocumentSchema = (
  messages: {
    nameRequired: string;
    nameTooLong: string;
    notesTooLong: string;
    selectionRequired: string;
  },
  source: "device" | "library" = "device",
) =>
  z
    .object({
      type: z.enum(PRODUCT_DOCUMENT_TYPES),
      displayName:
        source === "device" ? z.string().trim().max(255, messages.nameTooLong) : z.string(),
      documentDate: z.string(),
      notes: source === "device" ? z.string().max(2000, messages.notesTooLong) : z.string(),
      allowAiRead: z.boolean(),
      items: z
        .array(
          z.object({
            companyDocumentId: z.number().int().positive(),
            title: z.string(),
            fileName: z.string(),
          }),
        )
        .max(50, messages.selectionRequired),
    })
    .superRefine((values, ctx) => {
      if (source === "device" && !values.displayName)
        ctx.addIssue({ code: "custom", path: ["displayName"], message: messages.nameRequired });
      if (
        source === "library" &&
        (!values.items.length ||
          new Set(values.items.map((item) => item.companyDocumentId)).size !== values.items.length)
      )
        ctx.addIssue({ code: "custom", path: ["items"], message: messages.selectionRequired });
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
