/**
 * Nhãn KPI có phần giải thích trong ngoặc ở cuối ("Hiệu suất nhân sự (Doanh thu/nhân sự)"):
 * phần ngoặc dài (≥ 6 ký tự) tự xuống dòng riêng để không bị ngắt giữa chừng; ngoặc ngắn như "(YTD)" giữ nguyên cùng dòng.
 * Dùng kèm `whitespace-pre-line` trên phần tử hiển thị nhãn.
 */
export const breakLabelNote = (label: string): string => {
  const match = /^(.*?)\s*(\([^()]{6,}\))\s*$/.exec(label);
  return match ? `${match[1]}\n${match[2]}` : label;
};
