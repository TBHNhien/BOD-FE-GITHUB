/** Tài liệu mà công cụ của `bod-api` đã trả về trong phiên chat. */
export interface AiDocumentRef {
  source: string;
  documentId: number;
  title?: string;
  fileName?: string;
  fileType?: string;
  folderPath?: string;
  /** Link SharePoint, chỉ có với tài liệu đồng bộ từ SharePoint. */
  webUrl?: string;
}

type TableRow = Record<string, unknown>;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const textOf = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

const normalize = (value: unknown) => textOf(value)?.normalize("NFC").toLowerCase();

const toDocument = (value: Record<string, unknown>): AiDocumentRef | null => {
  const source = textOf(value.source);
  // AI có thể chép id dạng chuỗi.
  const documentId = Number(textOf(value.documentId) ?? value.documentId ?? NaN);
  if (!source || !Number.isInteger(documentId) || documentId <= 0) return null;
  const metadata = isRecord(value.metadata) ? value.metadata : {};
  return {
    source,
    documentId,
    title: textOf(value.title),
    fileName: textOf(value.fileName),
    fileType: textOf(value.fileType),
    folderPath: textOf(value.folderPath),
    webUrl: textOf(value.webUrl) ?? textOf(metadata.webUrl),
  };
};

/** Gom mọi tài liệu (`source` + `documentId`) có trong kết quả JSON của các công cụ, không trùng lặp với `known`. */
export const collectAiDocuments = (
  toolResults: readonly string[],
  known: readonly AiDocumentRef[] = [],
): AiDocumentRef[] => {
  const found = new Map(known.map((item) => [`${item.source}:${item.documentId}`, item]));
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (!isRecord(value)) return;
    const document = toDocument(value);
    if (!document) {
      Object.values(value).forEach(visit);
      return;
    }
    const key = `${document.source}:${document.documentId}`;
    const seen = Object.entries(found.get(key) ?? {}).filter(([, field]) => field !== undefined);
    found.set(key, { ...document, ...Object.fromEntries(seen) });
  };
  for (const raw of toolResults) {
    if (!raw.includes('"documentId"')) continue;
    try {
      visit(JSON.parse(raw));
    } catch {
      // Kết quả không phải JSON thì không có tài liệu nào để gom.
    }
  }
  return [...found.values()];
};

/**
 * Tìm tài liệu mà một dòng của bảng AI vẽ đang nói tới, và cột chứa tên của nó. Ưu tiên `source` + `documentId` AI
 * ghi trong dòng. Không có thì so tên, nhưng loại file hoặc thư mục cũng phải khớp: "CDP" trong bảng sản phẩm không
 * phải là file "CDP". Còn nhiều tài liệu khớp như nhau thì bỏ qua, để không mở nhầm file.
 */
export const findRowDocument = (
  row: TableRow,
  columnKeys: readonly string[],
  documents: readonly AiDocumentRef[],
): { document: AiDocumentRef; columnKey: string } | null => {
  const nameColumnOf = ({ title, fileName }: AiDocumentRef) =>
    columnKeys.find((key) => {
      const cell = normalize(row[key]);
      return cell !== undefined && (cell === normalize(title) || cell === normalize(fileName));
    });

  const stated = toDocument(row);
  if (stated) {
    const document =
      documents.find(
        ({ source, documentId }) => source === stated.source && documentId === stated.documentId,
      ) ?? stated;
    const columnKey = nameColumnOf(document) ?? columnKeys.find((key) => textOf(row[key]));
    return columnKey ? { document, columnKey } : null;
  }

  const matches = documents.flatMap((document) => {
    const columnKey = nameColumnOf(document);
    if (!columnKey) return [];
    const otherCells = columnKeys
      .filter((key) => key !== columnKey)
      .map((key) => normalize(row[key])?.replace(/^\./, ""));
    const evidence = [
      normalize(row[columnKey]) === normalize(document.fileName),
      ...[document.fileType, document.folderPath].map(
        (value) => value !== undefined && otherCells.includes(normalize(value)),
      ),
    ].filter(Boolean).length;
    return evidence > 0 ? [{ document, columnKey, evidence }] : [];
  });
  const strongest = Math.max(0, ...matches.map(({ evidence }) => evidence));
  const best = matches.filter(({ evidence }) => evidence === strongest);
  return best.length === 1 ? { document: best[0].document, columnKey: best[0].columnKey } : null;
};
