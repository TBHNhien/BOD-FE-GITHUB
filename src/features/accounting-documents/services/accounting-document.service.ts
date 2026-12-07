import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, callBlob } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  AccountingDocument,
  AccountingDocumentCategory,
  AccountingDocumentCategoryWrite,
  AccountingDocumentGroup,
  AccountingDocumentListParams,
} from "../types/accounting-document.type";

const ROUTES = ApiRouters.ACCOUNTING_DOCUMENTS;

export const getAccountingDocumentCategories = (
  params: { isActive?: boolean },
  options?: RequestOptions,
) => callApi<AccountingDocumentCategory[]>(ROUTES.CATEGORIES, params, "get", options);

export const createAccountingDocumentCategory = (payload: AccountingDocumentCategoryWrite) =>
  callApi<AccountingDocumentCategory>(ROUTES.CATEGORIES, payload, "post");

export const updateAccountingDocumentCategory = (
  id: number,
  payload: AccountingDocumentCategoryWrite,
) => callApi<null>(ROUTES.CATEGORY(id), payload, "put");

export const deleteAccountingDocumentCategory = (id: number) =>
  callApi<null>(ROUTES.CATEGORY(id), undefined, "delete");

export const getAccountingDocuments = (
  params: AccountingDocumentListParams,
  options?: RequestOptions,
) => callApi<AccountingDocument[]>(ROUTES.ROOT, params, "get", options);

/** `multipart/form-data` — field theo §4.3/§4.4 (`file` chỉ gửi khi chọn file mới). */
export const createAccountingDocument = (payload: FormData) =>
  callApi<AccountingDocument>(ROUTES.ROOT, payload, "post");

export const updateAccountingDocument = (id: number, payload: FormData) =>
  callApi<AccountingDocument>(ROUTES.DETAIL(id), payload, "put");

export const deleteAccountingDocument = (id: number) =>
  callApi<null>(ROUTES.DETAIL(id), undefined, "delete");

export const getAccountingDocumentFile = (id: number) => callBlob(ROUTES.FILE(id));

export const getExecutiveAccountingDocuments = (year: number, options?: RequestOptions) =>
  callApi<AccountingDocumentGroup[]>(ROUTES.EXECUTIVE, { year }, "get", options);

export const getExecutiveAccountingDocumentFile = (id: number) =>
  callBlob(ROUTES.EXECUTIVE_FILE(id));
