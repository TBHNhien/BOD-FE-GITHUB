export type ProductDocumentType = "INTRODUCTION" | "CONTRACT_TEMPLATE";
export interface ProductDocumentFile {
  fileAttachmentId: number;
  fileName: string;
  size: number;
  contentType: string | null;
  downloadUrl: string;
}
export interface ProductDocument {
  id: number;
  productId: number;
  type: ProductDocumentType;
  displayName: string;
  documentDate: string | null;
  notes: string | null;
  file: ProductDocumentFile;
  allowAiRead: boolean;
  createdAt: string | null;
  lastModifiedAt: string | null;
}
export interface CreateProductDocumentRequest {
  type: ProductDocumentType;
  displayName: string;
  fileAttachmentId: number;
  documentDate?: string | null;
  notes?: string | null;
  allowAiRead?: boolean;
}
export type UpdateProductDocumentRequest = Partial<CreateProductDocumentRequest>;
