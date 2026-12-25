const SOFT_BREAKS_RE = /\r\n?|[\v\f\u0085\u2028\u2029]/g;

/** Word và PowerPoint dán ngắt dòng mềm (Shift + Enter) thành ký tự trình duyệt không xuống dòng, làm chữ dính nhau. */
export const normalizeSoftBreaks = (text: string): string => text.replace(SOFT_BREAKS_RE, "\n");
