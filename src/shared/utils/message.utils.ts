import { createTranslator } from "next-intl";
import { formatMonthShort, getActiveLocale } from "./active-locale";

/**
 * Schema Zod, route BFF và skeleton ghi thẳng khoá trong file ngôn ngữ (`validation.*`, `labels.*`);
 * `tm` dịch khoá đó tại chỗ hiển thị. Câu có biến ghi bằng `msg`. Văn bản không phải khoá (tin nhắn BE)
 * giữ nguyên, trừ tên do BE/mock trả về bằng tiếng Việt có trong `dataLabels`.
 */
export interface MessageSource {
  validation?: object;
  labels?: object;
  dataLabels?: object;
  /** `dataLabels` của `vi.json`, để dò ngược từ tên tiếng Việt ra khoá. */
  dataLabelSources?: Record<string, string>;
}

type MessageValues = Record<string, string | number>;

const KEY_PATTERN = /^(validation|labels|dataLabels)(\.\w+)+(\|\{.*\})?$/;

const createMessageTranslator = (locale: string, source: MessageSource) => {
  const translate = createTranslator({
    locale,
    messages: {
      validation: source.validation,
      labels: source.labels,
      dataLabels: source.dataLabels,
    } as unknown as Record<string, never>,
  }) as unknown as {
    (key: string, values?: MessageValues): string;
    has: (key: string) => boolean;
  };
  const dataKeys = new Map(
    Object.entries(source.dataLabelSources ?? {}).map(([key, text]) => [text, `dataLabels.${key}`]),
  );
  return { source, translate, dataKeys };
};

const translators = new Map<string, ReturnType<typeof createMessageTranslator>>();

/** Nạp file ngôn ngữ đang dùng; gọi trước khi `tm` chạy. */
export const registerMessages = (locale: string, source: MessageSource) => {
  if (translators.get(locale)?.source.validation === source.validation) return;
  translators.set(locale, createMessageTranslator(locale, source));
};

/** Ghép khoá với biến của câu, để mang được qua lỗi Zod và phản hồi BFF (vốn chỉ là chuỗi). */
export const msg = (key: string, values: MessageValues) => `${key}|${JSON.stringify(values)}`;

export const tm = (text: string, locale: string = getActiveLocale()): string => {
  const translator = translators.get(locale);
  if (!translator || !text) return text;
  const { translate, dataKeys } = translator;

  if (KEY_PATTERN.test(text)) {
    const separator = text.indexOf("|");
    const key = separator < 0 ? text : text.slice(0, separator);
    if (!translate.has(key)) return text;
    if (separator < 0) return translate(key);
    const values = JSON.parse(text.slice(separator + 1)) as MessageValues;
    return translate(
      key,
      Object.fromEntries(
        Object.entries(values).map(([name, value]) => [
          name,
          typeof value === "string" ? tm(value, locale) : value,
        ]),
      ),
    );
  }

  const dataKey = dataKeys.get(text);
  if (dataKey) return translate(dataKey);
  if (text.includes(" • ")) {
    return text
      .split(" • ")
      .map((part) => tm(part, locale))
      .join(" • ");
  }
  const month = /^T(\d{1,2})(\/\d{4})?$/.exec(text);
  if (month && locale !== "vi") return `${formatMonthShort(month[1])}${month[2] ?? ""}`;
  return text;
};

/** `tm` cho thông báo lỗi có thể trống. */
export const tmOptional = (text: string | undefined) => (text ? tm(text) : text);
