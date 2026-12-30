import {
  DOCUMENT_FILE_EXTENSIONS,
  MAX_DOCUMENT_FILE_BYTES,
} from "../schemas/document-library.schema";

export interface PickedFile {
  file: File;
  /** Các thư mục chứa file, từ ngoài vào trong; rỗng = file lẻ. */
  folders: readonly string[];
}

/** File hệ điều hành / Office tự sinh, người dùng không chủ ý tải lên. */
const SYSTEM_FILE = /^(\.|~\$)|^(thumbs\.db|desktop\.ini)$/i;

/** macOS trả tên có dấu dạng tách rời (NFD): đưa về NFC để khớp tên thư mục đã có. */
const cleanName = (name: string): string => name.normalize("NFC").trim();

const withoutSystemFiles = (picked: readonly PickedFile[]): PickedFile[] =>
  picked.filter(({ file }) => !SYSTEM_FILE.test(file.name));

/** Từ `<input type="file">`; ô chọn thư mục có thêm `webkitRelativePath`. */
export const filesFromInput = (files: FileList | null): PickedFile[] =>
  withoutSystemFiles(
    Array.from(files ?? [], (file) => ({
      file,
      folders: file.webkitRelativePath.split("/").slice(0, -1).map(cleanName),
    })),
  );

const readDirectory = async (directory: FileSystemDirectoryEntry): Promise<FileSystemEntry[]> => {
  const reader = directory.createReader();
  const entries: FileSystemEntry[] = [];
  // Chrome chỉ trả tối đa 100 mục mỗi lần: đọc tới khi rỗng.
  for (;;) {
    const batch = await new Promise<FileSystemEntry[]>((resolve, reject) =>
      reader.readEntries(resolve, reject),
    );
    if (batch.length === 0) return entries;
    entries.push(...batch);
  }
};

const readEntry = async (
  entry: FileSystemEntry,
  folders: readonly string[],
): Promise<PickedFile[]> => {
  if (entry.isFile) {
    const file = await new Promise<File>((resolve, reject) =>
      (entry as FileSystemFileEntry).file(resolve, reject),
    );
    return [{ file, folders }];
  }
  const children = await readDirectory(entry as FileSystemDirectoryEntry);
  const path = [...folders, cleanName(entry.name)];
  return (await Promise.all(children.map((child) => readEntry(child, path)))).flat();
};

/** Từ thao tác kéo thả. Phải gọi ngay trong sự kiện `drop`: sau đó trình duyệt xóa `dataTransfer`. */
export const filesFromDrop = async (data: DataTransfer): Promise<PickedFile[]> => {
  const entries = Array.from(data.items, (item) => item.webkitGetAsEntry()).filter(
    (entry) => entry !== null,
  );
  return withoutSystemFiles(
    (await Promise.all(entries.map((entry) => readEntry(entry, [])))).flat(),
  );
};

export type UploadIssue = "type" | "size";

/** Lý do file không tải lên được theo giới hạn của BE; `null` = hợp lệ. */
export const uploadIssueOf = (file: File): UploadIssue | null => {
  const name = file.name.toLowerCase();
  if (!DOCUMENT_FILE_EXTENSIONS.some((ext) => name.endsWith(ext))) return "type";
  return file.size <= 0 || file.size > MAX_DOCUMENT_FILE_BYTES ? "size" : null;
};

/** Tên tài liệu khi tải nhiều file: tên file bỏ phần đuôi. */
export const titleFromFileName = (name: string): string =>
  cleanName(name).replace(/\.[^.]+$/, "") || name;
