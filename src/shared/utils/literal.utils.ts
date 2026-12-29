import en from "@/messages/literals.en.json";
import zh from "@/messages/literals.zh.json";
import { formatMonthShort, getActiveLocale } from "./active-locale";

/**
 * Dịch câu viết cứng bằng tiếng Việt (lỗi Zod, thông báo BFF, nhãn skeleton…) tại chỗ hiển thị.
 * Khoá là chính câu tiếng Việt; `{0}`, `{1}` khớp phần thay đổi. Không có trong từ điển thì giữ nguyên.
 */
const DICTIONARIES: Record<string, Record<string, string>> = { en, "zh-CN": zh };

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const patternCache = new Map<string, [RegExp, string][]>();

const getPatterns = (locale: string) => {
  let patterns = patternCache.get(locale);
  if (!patterns) {
    patterns = Object.entries(DICTIONARIES[locale] ?? {})
      .filter(([source]) => /\{\d\}/.test(source))
      // Khoá nhiều chữ cố định xét trước để khoá chung chung không nuốt mất.
      .sort(([a], [b]) => b.length - a.length)
      .map(([source, target]) => [
        new RegExp(
          `^${source
            .split(/\{\d\}/)
            .map(escapeRegExp)
            .join("(.+?)")}$`,
        ),
        target,
      ]);
    patternCache.set(locale, patterns);
  }
  return patterns;
};

export const tl = (text: string, locale: string = getActiveLocale()): string => {
  const dictionary = DICTIONARIES[locale];
  if (!dictionary || !text) return text;
  const exact = dictionary[text];
  if (exact) return exact;
  if (text.includes(" • ")) {
    return text
      .split(" • ")
      .map((part) => tl(part, locale))
      .join(" • ");
  }
  const month = /^T(\d{1,2})(\/\d{4})?$/.exec(text);
  if (month) return `${formatMonthShort(month[1])}${month[2] ?? ""}`;
  for (const [pattern, target] of getPatterns(locale)) {
    const match = pattern.exec(text);
    if (match) {
      return target.replace(/\{(\d)\}/g, (_, index) => tl(match[Number(index) + 1] ?? "", locale));
    }
  }
  return text;
};

/** `tl` cho thông báo lỗi có thể trống. */
export const tlOptional = (text: string | undefined) => (text ? tl(text) : text);
