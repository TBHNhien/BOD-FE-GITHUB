/**
 * Trần trục Y chia 4 khoảng đều với bước "đẹp" 1 · 2 · 5 × 10ⁿ, để mốc không lẻ (0,3 / 0,8) và không trùng
 * nhau sau khi làm tròn. Dữ liệu toàn 0 → trục 0…4. `integer`: bước tối thiểu 1 (số người, số khách hàng…).
 */
export const niceAxisMax = (dataMax: number, { integer = false } = {}): number => {
  if (!(dataMax > 0)) return 4;
  const raw = dataMax / 4;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 5, 10].find((s) => raw <= s * magnitude) ?? 10) * magnitude;
  // toPrecision bỏ sai số dấu phẩy động (0,1 × 4 = 0,4000000001).
  return Number(((integer ? Math.max(1, step) : step) * 4).toPrecision(12));
};

/** Nhãn cùng một năm ("T1/2026"…"T12/2026") → bỏ "/2026" vì năm đã có ở bộ lọc, 12 nhãn không còn đè nhau. */
export const shortenSameYearLabels = (labels: readonly string[]): readonly string[] => {
  const year = /\/(\d{4})$/.exec(labels[0] ?? "")?.[1];
  return year && labels.every((label) => label.endsWith(`/${year}`))
    ? labels.map((label) => label.slice(0, -(year.length + 1)))
    : labels;
};

/** Tổng độ dài Euclidean của chuỗi điểm SVG (dùng cho hiệu ứng vẽ đường `stroke-dashoffset`). */
export const polylineLength = (points: readonly { x: number; y: number }[]): number => {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return Math.max(1, total);
};

/** Tạo chuỗi SVG path khép kín từ đường line xuống `baseY` để tô vùng gradient dịu bên dưới. */
export const buildAreaPath = (
  points: readonly { x: number; y: number }[],
  baseY: number,
): string => {
  if (points.length < 2) return "";
  const first = points[0];
  const last = points[points.length - 1];
  const line = points.map((p) => `${p.x},${p.y}`).join(" L ");
  return `M ${first.x},${baseY} L ${line} L ${last.x},${baseY} Z`;
};
