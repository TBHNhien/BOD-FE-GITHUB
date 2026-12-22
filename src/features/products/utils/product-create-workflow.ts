import type { SaasCategoryWritePayload } from "@/features/saas-categories";
import type { ApiResponse } from "@/shared/types/api.type";
import type { ProductDocumentFormValues } from "../schemas/product-document.schema";
import type { CreateProductDocumentRequest } from "../types/product-document.type";
import type { ProductUpsertPayload } from "../types/product.type";

export interface PendingProductDocument {
  key: string;
  file: File;
  values: ProductDocumentFormValues;
}
export interface ProductCreateProgress {
  productId?: number;
  logoSaved?: boolean;
  documents: Record<string, { fileAttachmentId?: number; saved?: boolean }>;
  /** key gói dịch vụ đã tạo xong, để bấm thử lại không tạo trùng. */
  packages?: Record<string, boolean>;
}
export interface PendingProductPackage {
  key: string;
  payload: Omit<SaasCategoryWritePayload, "productId">;
}
interface ProductCreateApi {
  create: (payload: ProductUpsertPayload) => Promise<ApiResponse<{ id: number }>>;
  logo: (id: number, file: File) => Promise<ApiResponse<unknown>>;
  upload: (
    id: number,
    files: readonly File[],
    operationId: string,
  ) => Promise<ApiResponse<{ files: { fileAttachmentId: number }[] }>>;
  document: (id: number, payload: CreateProductDocumentRequest) => Promise<ApiResponse<unknown>>;
  package: (payload: SaasCategoryWritePayload) => Promise<ApiResponse<unknown>>;
}

/** Resume only unfinished child writes after the product has been created. */
export const createProductWithAssets = async (options: {
  progress: ProductCreateProgress;
  payload: ProductUpsertPayload;
  logo: File | null;
  documents: readonly PendingProductDocument[];
  packages: readonly PendingProductPackage[];
  api: ProductCreateApi;
  onCreated: () => void;
  uploadFailedMessage?: string;
}): Promise<ApiResponse<unknown>> => {
  const { progress, api } = options;
  if (progress.productId == null) {
    const created = await api.create(options.payload);
    if (!created.result) return created;
    progress.productId = created.data.id;
    options.onCreated();
  }
  const id = progress.productId;
  if (options.logo && !progress.logoSaved) {
    const uploaded = await api.logo(id, options.logo);
    if (!uploaded.result) return uploaded;
    progress.logoSaved = true;
  }
  for (const draft of options.documents) {
    const item = (progress.documents[draft.key] ??= {});
    if (item.saved) continue;
    if (item.fileAttachmentId == null) {
      const staged = await api.upload(id, [draft.file], draft.key);
      if (!staged.result) return staged;
      const file = staged.data.files[0];
      if (!file)
        throw new Error(options.uploadFailedMessage ?? "Upload response contains no file.");
      item.fileAttachmentId = file.fileAttachmentId;
    }
    const saved = await api.document(id, {
      ...draft.values,
      displayName: draft.values.displayName.trim(),
      documentDate: draft.values.documentDate || null,
      notes: draft.values.notes.trim() || null,
      fileAttachmentId: item.fileAttachmentId,
    });
    if (!saved.result) return saved;
    item.saved = true;
  }
  const savedPackages = (progress.packages ??= {});
  for (const draft of options.packages) {
    if (savedPackages[draft.key]) continue;
    const saved = await api.package({ ...draft.payload, productId: id });
    if (!saved.result) return saved;
    savedPackages[draft.key] = true;
  }
  return { result: true, statusCode: 200, message: "", data: null };
};
