/**
 * Bảng màu phân loại DUY NHẤT cho mọi biểu đồ — thứ tự ưu tiên do BOD chốt (10/12/2026):
 * Xanh lá → Cam → Vàng → Đỏ gạch → Xanh dương → Tím → Xám.
 *
 * Chuỗi/lát thứ N của một biểu đồ dùng `CHART_PALETTE[N]`; không tự xếp bảng màu riêng trong feature.
 * Xem "Chart Color Order Rule" trong AGENTS.md (kèm các ngoại lệ: màu trạng thái, nhóm "Khác").
 */
export const CHART_PALETTE = [
  "var(--chart-1)", // xanh lá
  "var(--chart-3)", // cam
  "var(--chart-2)", // vàng
  "var(--chart-6)", // đỏ gạch (không phải --destructive)
  "var(--chart-4)", // xanh dương
  "var(--chart-5)", // tím
  "var(--muted-foreground)", // xám
] as const;

/** Nhóm gộp "Khác" / chưa phân loại luôn dùng xám, không chiếm một vị trí trong thứ tự ưu tiên. */
export const CHART_OTHER_COLOR = "var(--muted-foreground)";
