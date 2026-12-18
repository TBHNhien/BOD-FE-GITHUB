import type { ProductDocumentFormValues } from "../schemas/product-document.schema";
import type { ProductDocument, UpdateProductDocumentRequest } from "../types/product-document.type";

export const toProductDocumentMetadata = (values: ProductDocumentFormValues) => ({
  ...values,
  displayName: values.displayName.trim(),
  documentDate: values.documentDate || null,
  notes: values.notes.trim() || null,
});

export const toProductDocumentPatch = (
  previous: ProductDocument,
  values: ProductDocumentFormValues,
  replacementFileId: number | null,
): UpdateProductDocumentRequest => {
  const payload = toProductDocumentMetadata(values);
  const patch: UpdateProductDocumentRequest = {};
  if (payload.type !== previous.type) patch.type = payload.type;
  if (payload.displayName !== previous.displayName) patch.displayName = payload.displayName;
  if (payload.documentDate !== previous.documentDate) patch.documentDate = payload.documentDate;
  if (payload.notes !== previous.notes) patch.notes = payload.notes;
  if (payload.allowAiRead !== previous.allowAiRead) patch.allowAiRead = payload.allowAiRead;
  if (replacementFileId != null) patch.fileAttachmentId = replacementFileId;
  return patch;
};
