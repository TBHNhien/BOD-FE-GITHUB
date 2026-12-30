import type { SaasCategoryWritePayload } from "@/features/saas-categories";
import type { ApiResponse } from "@/shared/types/api.type";
import type { ProductDocumentFormValues } from "../schemas/product-document.schema";
import type {
  CreateProductDocumentRequest,
  ImportProductDocumentsFromCompanyRequest,
} from "../types/product-document.type";
import { toProductCompanyImport, toProductDocumentMetadata } from "./product-document.utils";
import type { ProductUpsertPayload } from "../types/product.type";

export interface PendingProductDocument {
  key: string;
  source: "device" | "library";
  file: File | null;
  values: ProductDocumentFormValues;
}
export interface ProductCreateProgress {
  productId?: number;
  logoSaved?: boolean;
  documents: Record<string, { fileAttachmentId?: number; saved?: boolean; uncertain?: boolean }>;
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
  importDocuments: (
    id: number,
    payload: ImportProductDocumentsFromCompanyRequest,
  ) => Promise<ApiResponse<unknown>>;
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
  importUncertainMessage?: string;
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
    const uncertain = (): ApiResponse<unknown> => ({
      result: false,
      statusCode: 0,
      data: null,
      message: options.importUncertainMessage ?? "labels.products.importOutcomeUnknown",
    });
    if (item.uncertain) return uncertain();
    if (draft.source === "library") {
      item.uncertain = true;
      let imported: ApiResponse<unknown>;
      try {
        imported = await api.importDocuments(id, toProductCompanyImport(draft.values));
      } catch {
        return uncertain();
      }
      if (!imported.result && (imported.statusCode >= 500 || !imported.statusCode))
        return uncertain();
      item.uncertain = false;
      if (!imported.result) return imported;
      item.saved = true;
      continue;
    }
    if (!draft.file) throw new Error(options.uploadFailedMessage ?? "labels.products.uploadFailed");
    if (item.fileAttachmentId == null) {
      const staged = await api.upload(id, [draft.file], draft.key);
      if (!staged.result) return staged;
      const file = staged.data.files[0];
      if (!file)
        throw new Error(options.uploadFailedMessage ?? "Upload response contains no file.");
      item.fileAttachmentId = file.fileAttachmentId;
    }
    const saved = await api.document(id, {
      ...toProductDocumentMetadata(draft.values),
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
