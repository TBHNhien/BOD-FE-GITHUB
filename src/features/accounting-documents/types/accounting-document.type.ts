/** Hồ sơ kế toán — FE_ACCOUNTING_DOCUMENTS_CONTRACT (07/12/2026). */

export type AccountingDocumentStatus = "RECONCILING" | "CLOSED";

export interface AccountingDocumentCategory {
  id: number;
  /** Mã BE tự sinh từ tên, không sửa được. */
  code: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string | null;
  lastModifiedAt: string | null;
}

export interface AccountingDocumentCategoryWrite {
  name: string;
  sortOrder: number;
  isActive: boolean;
}

export interface AccountingDocument {
  id: number;
  /** Cha trực tiếp; `null` = hồ sơ gốc (FE_ACCOUNTING_DOCUMENTS_PARENT_CHILD_API). Dashboard Điều Hành không dùng. */
  parentDocumentId?: number | null;
  /** Chỉ có ở GET danh sách (có con trực tiếp chưa xoá, không phụ thuộc bộ lọc); POST/PUT không trả. */
  hasChildren?: boolean;
  categoryId: number;
  categoryCode: string;
  categoryName: string;
  year: number;
  title: string;
  /** `null` = ẩn nhãn kỳ. */
  periodLabel: string | null;
  /** `YYYY-MM-DD` */
  documentDate: string;
  status: AccountingDocumentStatus;
  fileAttachmentId: number;
  fileName: string;
  fileSizeBytes: number;
  contentType: string;
  createdAt?: string | null;
  lastModifiedAt?: string | null;
}

export interface AccountingDocumentListParams {
  year?: number;
  categoryId?: number;
  status?: AccountingDocumentStatus;
  search?: string;
  /** Chỉ hồ sơ gốc (`parentDocumentId = null`). Không gửi cùng `parentDocumentId` (BE trả 400). */
  rootOnly?: boolean;
  /** Các con trực tiếp của hồ sơ này. */
  parentDocumentId?: number;
}

/** Nhóm theo danh mục cho widget Điều Hành; BE chỉ trả danh mục có hồ sơ trong năm. */
export interface AccountingDocumentGroup {
  categoryId: number;
  categoryCode: string;
  categoryName: string;
  sortOrder: number;
  documents: AccountingDocument[];
}
