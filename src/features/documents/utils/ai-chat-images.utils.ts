export const AI_CHAT_IMAGE_MAX_COUNT = 5;
export const AI_CHAT_IMAGE_MAX_MB = 5;
const AI_CHAT_IMAGE_MAX_BYTES = AI_CHAT_IMAGE_MAX_MB * 1024 * 1024;
const AI_CHAT_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const AI_CHAT_IMAGE_ACCEPT = AI_CHAT_IMAGE_TYPES.join(",");

export type AiChatImageRejection = "type" | "size" | "count";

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
    } else if (file.size === 0 || file.size > AI_CHAT_IMAGE_MAX_BYTES) {
      rejected.push({ name: file.name, reason: "size" });
    } else if (alreadyAttached + accepted.length >= AI_CHAT_IMAGE_MAX_COUNT) {
      rejected.push({ name: file.name, reason: "count" });
    } else {
      accepted.push(file);
    }
  }
  return { accepted, rejected };
};
