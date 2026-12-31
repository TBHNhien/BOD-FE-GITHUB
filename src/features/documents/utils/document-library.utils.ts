import type {
  CompanyDocument,
  DocumentAccessLevel,
  DocumentFolderTreeNode,
  DocumentLanguage,
  DocumentSource,
} from "../types/document-library.type";

/** Thứ tự tăng dần theo mức bảo mật (§3.2). */
export const DOCUMENT_ACCESS_LEVELS = [
  "ALL",
  "MANAGER",
  "ADMIN",
  "SUPER_ADMIN",
] as const satisfies readonly DocumentAccessLevel[];

export const DOCUMENT_LANGUAGES = [
  "NONE",
  "VI",
  "EN",
  "ZH",
] as const satisfies readonly DocumentLanguage[];

/** Bộ lọc màn xem: chỉ các ngôn ngữ có thật. */
export const TAGGED_LANGUAGES = ["VI", "EN", "ZH"] as const satisfies readonly DocumentLanguage[];

export const isDocumentLanguage = (value: string): value is DocumentLanguage =>
  (DOCUMENT_LANGUAGES as readonly string[]).includes(value);

export const DOCUMENT_SOURCES = [
  "SHAREPOINT",
  "MANUAL",
] as const satisfies readonly DocumentSource[];

/** Giá trị `fileType` BE trả, ứng với các đuôi file được phép upload (§4.2d). */
export const DOCUMENT_FILE_TYPES = [
  "PDF",
  "PPTX",
  "PPT",
  "DOCX",
  "DOC",
  "XLSX",
  "XLS",
  "PNG",
  "JPG",
  "JPEG",
  "MP4",
  "TXT",
  "MD",
] as const;

export const DOCUMENT_FILE_TYPE_OPTIONS = DOCUMENT_FILE_TYPES.map((type) => ({
  value: type,
  label: type,
}));

/** Office: trình duyệt không vẽ được từ blob nên xem trên SharePoint (PowerPoint/Word/Excel Online). */
const OFFICE_FILE_TYPES: ReadonlySet<string> = new Set([
  "PPTX",
  "PPT",
  "DOCX",
  "DOC",
  "XLSX",
  "XLS",
]);

export const isOfficeFileType = (fileType: string | undefined): boolean =>
  OFFICE_FILE_TYPES.has(fileType?.toUpperCase() ?? "");

/** Link SharePoint của tài liệu / thư mục, chỉ nhận `https://` để không mở link lạ từ dữ liệu đồng bộ. */
export const sharePointUrlOf = (
  doc: Pick<CompanyDocument, "source" | "externalWebUrl">,
): string | null =>
  doc.source === "SHAREPOINT" && doc.externalWebUrl?.startsWith("https://")
    ? doc.externalWebUrl
    : null;

/** File Office có link SharePoint: bấm mở SharePoint thay vì tải về. */
export const opensOnSharePoint = (doc: CompanyDocument): boolean =>
  sharePointUrlOf(doc) !== null && isOfficeFileType(doc.fileType);

/** Link sang chat AI kèm câu hỏi điền sẵn (`?ask=`); chat chỉ điền vào ô nhập, không tự gửi. */
export const buildAskAiHref = (chatPath: string, prompt: string): string =>
  `${chatPath}?ask=${encodeURIComponent(prompt)}`;

/** Tên icon thư mục mà FE vẽ được; tên khác dùng icon thư mục mặc định. */
export const FOLDER_ICON_NAMES = ["layers", "lightbulb", "handshake", "shield"] as const;

export interface FlatFolder {
  node: DocumentFolderTreeNode;
  depth: number;
}

/** Trải cây thành danh sách theo thứ tự hiển thị, kèm độ sâu để thụt lề. */
export const flattenFolders = (nodes: readonly DocumentFolderTreeNode[], depth = 0): FlatFolder[] =>
  nodes.flatMap((node) => [{ node, depth }, ...flattenFolders(node.children, depth + 1)]);

/** Đường đi từ thư mục gốc tới `id` (gồm cả nó); không thấy thì rỗng. */
export const findFolderPath = (
  nodes: readonly DocumentFolderTreeNode[],
  id: number | null,
): DocumentFolderTreeNode[] => {
  for (const node of nodes) {
    if (node.id === id) return [node];
    const path = findFolderPath(node.children, id);
    if (path.length > 0) return [node, ...path];
  }
  return [];
};

/** Nhãn thụt lề cho ô chọn thư mục. */
export const folderOptionLabel = ({ node, depth }: FlatFolder): string =>
  `${"— ".repeat(depth)}${node.name}`;

/**
 * File upload tay trùng tên trong cùng thư mục mà đã có bản cập nhật sau nó (cùng luật trùng của BE khi tải lại).
 * shortcut: chỉ so trong danh sách đang tải, bản mới nằm ở trang khác thì không nhận ra; cần đủ thì để BE trả cờ này.
 */
export const outdatedDocumentIds = (docs: readonly CompanyDocument[]): ReadonlySet<number> => {
  const newest = new Map<string, CompanyDocument>();
  const outdated = new Set<number>();
  const timeOf = (doc: CompanyDocument) => Date.parse(doc.updatedAt ?? "") || 0;

  for (const doc of docs) {
    if (doc.source !== "MANUAL") continue;
    const key = `${doc.folderId}/${doc.fileName.trim().normalize("NFC").toLowerCase()}`;
    const other = newest.get(key);
    const isNewer = !other || (timeOf(doc) - timeOf(other) || doc.id - other.id) > 0;
    if (isNewer) newest.set(key, doc);
    if (other) outdated.add(isNewer ? other.id : doc.id);
  }
  return outdated;
};
