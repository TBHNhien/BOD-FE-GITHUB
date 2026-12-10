/**
 * Bảng màu phân loại DUY NHẤT cho mọi biểu đồ — thứ tự ưu tiên do BOD chốt (10/12/2026):
 * Xanh lá → Cam → Vàng → Đỏ gạch → Xanh dương → Tím → Xanh ngọc sáng (không dùng màu đen).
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
  "var(--chart-7)", // xanh ngọc sáng
] as const;

/** Nhóm gộp "Khác" / chưa phân loại dùng xám sáng (không dùng màu đen/xám tối). */
export const CHART_OTHER_COLOR = "var(--chart-other)";

/** Màu ngữ nghĩa tài chính cho biểu đồ P&L (CEO 10/12/2026): Lợi Nhuận xanh lá, Chi Phí đỏ gạch, Doanh Thu cam. */
export const PNL_SEMANTIC_COLORS = {
  revenue: "var(--chart-3)",
  cost: "var(--chart-6)",
  profit: "var(--chart-1)",
} as const;
