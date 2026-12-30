import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, callBlob } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  ProductDocument,
  ImportProductDocumentsFromCompanyRequest,
  ProductDocumentDownloadUrlResponse,
  ProductDocumentFile,
  ProductDocumentType,
  CreateProductDocumentRequest,
  UpdateProductDocumentRequest,
} from "../types/product-document.type";
type Id = string | number;
export const getProductDocuments = (id: Id, type?: ProductDocumentType, options?: RequestOptions) =>
  callApi<ProductDocument[]>(
    ApiRouters.PRODUCTS.DOCUMENTS(id),
    type ? { type } : undefined,
    "get",
    options,
  );
export const getProductDocument = (id: Id, documentId: Id, options?: RequestOptions) =>
  callApi<ProductDocument>(ApiRouters.PRODUCTS.DOCUMENT(id, documentId), undefined, "get", options);
export const createProductDocument = (id: Id, payload: CreateProductDocumentRequest) =>
  callApi<ProductDocument>(ApiRouters.PRODUCTS.DOCUMENTS(id), payload, "post");
export const updateProductDocument = (
  id: Id,
  documentId: Id,
  payload: UpdateProductDocumentRequest,
) => callApi<ProductDocument>(ApiRouters.PRODUCTS.DOCUMENT(id, documentId), payload, "patch");
export const deleteProductDocument = (id: Id, documentId: Id) =>
  callApi<null>(ApiRouters.PRODUCTS.DOCUMENT(id, documentId), undefined, "delete");
export const uploadProductDocumentFiles = (id: Id, files: readonly File[], operationId: string) => {
  const body = new FormData();
  body.set("OperationId", operationId);
  files.forEach((file) => body.append("Files", file));
  return callApi<{ files: ProductDocumentFile[] }>(
    ApiRouters.PRODUCTS.DOCUMENT_FILES(id),
    body,
    "post",
    { timeout: 150_000 },
  );
};
export const downloadProductDocument = (id: Id, fileId: Id) =>
  callBlob(ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD(id, fileId));
export const uploadProductLogo = (id: Id, file: File) => {
  const body = new FormData();
  body.set("file", file);
  return callApi<{ logoFileId: number }>(ApiRouters.PRODUCTS.LOGO(id), body, "post", {
    timeout: 150_000,
  });
};
export const deleteProductLogo = (id: Id) =>
  callApi<null>(ApiRouters.PRODUCTS.LOGO(id), undefined, "delete");

export const importProductDocumentsFromCompany = (
  id: Id,
  payload: ImportProductDocumentsFromCompanyRequest,
) =>
  callApi<ProductDocument[]>(ApiRouters.PRODUCTS.DOCUMENTS_FROM_COMPANY(id), payload, "post", {
    retry: 0,
  });
export const getProductDocumentDownloadUrl = (
  id: Id,
  fileId: Id,
  inline = false,
  options?: RequestOptions,
) =>
  callApi<ProductDocumentDownloadUrlResponse>(
    ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD_URL(id, fileId),
    { inline },
    "get",
    options,
  );
