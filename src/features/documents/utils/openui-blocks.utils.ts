export interface OpenUiTextPart {
  kind: "text" | "openui";
  value: string;
  /** Khối chưa có dấu ``` đóng: AI đang viết dở, hoặc câu trả lời bị dừng giữa chừng. */
  isOpen?: boolean;
}

const FENCE = "```openui";
/** Nuốt luôn dòng trống quanh khối, như khối mermaid: thẻ đã có lề riêng. Dấu đóng phải nằm đầu dòng. */
const BLOCK_RE =
  /\s*```openui(?:-lang)?[ \t]*\r?\n([\s\S]*?)(?:(?:^|\n)```[ \t]*(?:\r?\n\s*|$)|$(?![\s\S]))/g;

/** Bỏ dấu mở khối đang được viết dở ở cuối (từ ` đến ```openui-lang), để mã không loé lên trước khi có thẻ. */
const withoutPartialFence = (text: string) => {
  const lineStart = text.lastIndexOf("\n") + 1;
  const lastLine = text.slice(lineStart).trim();
  const isPartialFence = lastLine !== "" && `${FENCE}-lang`.startsWith(lastLine);
  return isPartialFence ? text.slice(0, lineStart).trimEnd() : text;
};

/** Tách câu trả lời AI thành phần chữ và các khối ```openui (thẻ). */
export const splitOpenUiBlocks = (text: string, isStreaming = false): OpenUiTextPart[] => {
  const parts: OpenUiTextPart[] = [];
  const addText = (value: string, isLast: boolean) => {
    const shown = isLast && isStreaming ? withoutPartialFence(value) : value;
    if (shown.trim()) parts.push({ kind: "text", value: shown });
  };

  let cursor = 0;
  for (const match of text.matchAll(BLOCK_RE)) {
    addText(text.slice(cursor, match.index), false);
    const isOpen = !/(?:^|\n)```[ \t]*\s*$/.test(
      match[0].slice(match[0].indexOf(FENCE) + FENCE.length),
    );
    parts.push({ kind: "openui", value: match[1], isOpen });
    cursor = match.index + match[0].length;
  }
  addText(text.slice(cursor), true);
  return parts;
};

/** Câu trả lời không kèm mã của thẻ, để chép vào clipboard. */
export const withoutOpenUiBlocks = (text: string): string =>
  splitOpenUiBlocks(text)
    .flatMap(({ kind, value }) => (kind === "text" ? [value.trim()] : []))
    .join("\n\n");
