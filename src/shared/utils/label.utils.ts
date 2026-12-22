/**
 * Nhãn KPI có phần giải thích trong ngoặc ở cuối ("Hiệu suất nhân sự (Doanh thu/nhân sự)"):
 * phần ngoặc dài (≥ 6 ký tự) tự xuống dòng riêng để không bị ngắt giữa chừng; ngoặc ngắn như "(YTD)" giữ nguyên cùng dòng.
 * Dùng kèm `whitespace-pre-line` trên phần tử hiển thị nhãn.
 */
export const breakLabelNote = (label: string): string => {
  const match = /^(.*?)\s*(\([^()]{6,}\))\s*$/.exec(label);
  return match ? `${match[1]}\n${match[2]}` : label;
};

const LEGAL_PREFIX =
  /^(tổng công ty|công ty|cty|tập đoàn|cổ phần|cp|tnhh|mtv|một thành viên|trách nhiệm hữu hạn)(\s+|$)/iu;
const LEGAL_SUFFIX = /[\s,]+(jsc|co\.?,?\s*ltd\.?|ltd\.?|corp\.?)$/iu;

/**
 * Tên công ty ngắn cho biểu đồ: bỏ pháp danh đầu/cuối ("Công ty CP DATT" → "DATT",
 * "Công ty TNHH MEBI TEST" → "MEBI TEST"). Không còn gì thì trả lại tên gốc.
 */
export const shortCompanyName = (name: string): string => {
  let short = name.trim();
  while (LEGAL_PREFIX.test(short)) short = short.replace(LEGAL_PREFIX, "");
  short = short.replace(LEGAL_SUFFIX, "").trim();
  return short || name.trim();
};

/**
 * Viết hoa chữ cái đầu mỗi từ theo quy ước tiêu đề của hệ thống ("Báo cáo tài chính" → "Báo Cáo Tài Chính").
 * Phần còn lại của từ giữ nguyên để không làm hỏng chữ viết tắt (BCTC, BHXH).
 */
export const toTitleCase = (text: string): string =>
  text.replace(
    /(^|[\s/(\-])(\p{Ll})/gu,
    (_, lead: string, first: string) => lead + first.toLocaleUpperCase("vi"),
  );
