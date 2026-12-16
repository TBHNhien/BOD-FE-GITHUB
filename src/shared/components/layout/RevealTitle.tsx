import type { CSSProperties } from "react";

const splitGraphemes = (word: string): string[] => {
  const normalized = word.normalize("NFC");
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("und", { granularity: "grapheme" });
    return Array.from(segmenter.segment(normalized), (part) => part.segment);
  }
  return Array.from(normalized);
};

export interface RevealTitleProps {
  text: string;
}

/**
 * Hiệu ứng hiện tiêu đề chính theo từng chữ cái nối đuôi nhau trượt từ dưới lên qua mặt nạ clip
 * (`ds-char-rise`), giữ nguyên dấu tiếng Việt (NFC + UAX #29 grapheme) và không cắt dấu trên/dưới.
 */
export const RevealTitle = ({ text }: RevealTitleProps) => {
  const tokens = text.split(/(\s+)/).filter((part) => part.length > 0);
  const graphemeTokens = tokens.map((token) => ({
    isSpace: /^\s+$/.test(token),
    raw: token,
    chars: /^\s+$/.test(token) ? [] : splitGraphemes(token),
  }));

  const totalChars = graphemeTokens.reduce((sum, item) => sum + item.chars.length, 0);
  const stepMs = totalChars <= 12 ? 34 : Math.max(20, Math.round(420 / totalChars));

  const indexedTokens = graphemeTokens.reduce<
    { isSpace: boolean; chars: { char: string; delayMs: number }[] }[]
  >((acc, token) => {
    const startIdx = acc.reduce((sum, item) => sum + item.chars.length, 0);
    return [
      ...acc,
      {
        isSpace: token.isSpace,
        chars: token.chars.map((char, idx) => ({
          char,
          delayMs: (startIdx + idx) * stepMs,
        })),
      },
    ];
  }, []);

  return (
    <span className="inline">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {indexedTokens.map((token, tokenIdx) => {
          if (token.isSpace) {
            return <span key={`sp-${tokenIdx}`}> </span>;
          }
          return (
            <span key={`w-${tokenIdx}`} className="inline-flex whitespace-nowrap">
              {token.chars.map(({ char, delayMs }, charIdx) => (
                <span key={`c-${charIdx}`} className="-my-1.5 inline-block overflow-y-clip py-1.5">
                  <span
                    className="ds-char-rise"
                    style={{ "--char-delay": `${delayMs}ms` } as CSSProperties}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </span>
  );
};
