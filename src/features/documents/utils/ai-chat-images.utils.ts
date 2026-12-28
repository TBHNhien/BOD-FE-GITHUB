export const AI_CHAT_IMAGE_MAX_COUNT = 5;
export const AI_CHAT_IMAGE_MAX_MB = 5;
const AI_CHAT_IMAGE_MAX_BYTES = AI_CHAT_IMAGE_MAX_MB * 1024 * 1024;
const AI_CHAT_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const AI_CHAT_IMAGE_ACCEPT = AI_CHAT_IMAGE_TYPES.join(",");

export type AiChatImageRejection = "type" | "empty" | "size" | "count";

// AG-UI stream (`POST /api/ai/chat/stream`) nhận cả tài liệu; BE chặn ~20 MiB/file, body 40 MB,
// còn proxy Next chặn body 30 MB (`proxyClientMaxBodySize`) nên tổng file gốc giữ ≤ 20 MB (base64 +33%).
export const AI_CHAT_FILE_MAX_COUNT = 5;
export const AI_CHAT_FILE_MAX_MB = 20;
const AI_CHAT_FILE_MAX_BYTES = AI_CHAT_FILE_MAX_MB * 1024 * 1024;

/** Đuôi file → MIME mà BE chấp nhận; tra theo đuôi vì Windows hay báo sai/thiếu `file.type` (csv, md). */
const AI_CHAT_FILE_MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  txt: "text/plain",
  md: "text/markdown",
  csv: "text/csv",
  json: "application/json",
  xml: "application/xml",
};

export const AI_CHAT_FILE_ACCEPT = Object.keys(AI_CHAT_FILE_MIME_BY_EXT)
  .map((ext) => `.${ext}`)
  .join(",");

export const resolveAiChatFileMime = (file: File): string | null =>
  AI_CHAT_FILE_MIME_BY_EXT[file.name.split(".").pop()?.toLowerCase() ?? ""] ?? null;

export const isAiChatImageFile = (file: File): boolean =>
  resolveAiChatFileMime(file)?.startsWith("image/") ?? false;

/**
 * File trong lần dán vào ô nhập (ảnh chụp màn hình, ảnh hoặc tệp đã chép). Word, Excel chép chữ kèm ảnh chụp
 * của chính đoạn đó, nên có chữ định dạng thì trả về rỗng để trình duyệt dán chữ như thường.
 */
export const pickPastedFiles = (
  clipboard: Pick<DataTransfer, "files" | "types" | "getData">,
): File[] => {
  const isRichText = clipboard.types.includes("text/html") || clipboard.types.includes("text/rtf");
  const hasFormattedText = isRichText && clipboard.getData("text/plain").trim() !== "";
  return hasFormattedText ? [] : Array.from(clipboard.files);
};

export type AiChatFileRejection = "type" | "empty" | "size" | "count" | "total";

/** Lọc file cho AG-UI chat: đúng loại BE nhận, mỗi file và tổng dung lượng ≤ 20 MB, tối đa 5 file. */
export const pickAcceptedFiles = (
  attached: readonly File[],
  incoming: readonly File[],
): { accepted: File[]; rejected: { name: string; reason: AiChatFileRejection }[] } => {
  const accepted: File[] = [];
  const rejected: { name: string; reason: AiChatFileRejection }[] = [];
  let total = attached.reduce((sum, file) => sum + file.size, 0);
  for (const file of incoming) {
    if (!resolveAiChatFileMime(file)) {
      rejected.push({ name: file.name, reason: "type" });
    } else if (file.size === 0) {
      rejected.push({ name: file.name, reason: "empty" });
    } else if (file.size > AI_CHAT_FILE_MAX_BYTES) {
      rejected.push({ name: file.name, reason: "size" });
    } else if (attached.length + accepted.length >= AI_CHAT_FILE_MAX_COUNT) {
      rejected.push({ name: file.name, reason: "count" });
    } else if (total + file.size > AI_CHAT_FILE_MAX_BYTES) {
      rejected.push({ name: file.name, reason: "total" });
    } else {
      total += file.size;
      accepted.push(file);
    }
  }
  return { accepted, rejected };
};

/**
 * Splits picked files into those that fit the BE limits (JPEG/PNG/WebP, ≤ 5 MiB, ≤ 5 per exchange) and
 * the rest. The 16-megapixel limit is only known after decoding, so the BE still answers 413 for it.
 */
export const pickAcceptedImages = (
  alreadyAttached: number,
  incoming: readonly File[],
): { accepted: File[]; rejected: { name: string; reason: AiChatImageRejection }[] } => {
  const accepted: File[] = [];
  const rejected: { name: string; reason: AiChatImageRejection }[] = [];
  for (const file of incoming) {
    if (!AI_CHAT_IMAGE_TYPES.includes(file.type)) {
      rejected.push({ name: file.name, reason: "type" });
    } else if (file.size === 0) {
      rejected.push({ name: file.name, reason: "empty" });
    } else if (file.size > AI_CHAT_IMAGE_MAX_BYTES) {
      rejected.push({ name: file.name, reason: "size" });
    } else if (alreadyAttached + accepted.length >= AI_CHAT_IMAGE_MAX_COUNT) {
      rejected.push({ name: file.name, reason: "count" });
    } else {
      accepted.push(file);
    }
  }
  return { accepted, rejected };
};
