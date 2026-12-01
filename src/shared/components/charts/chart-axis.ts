/**
 * Tên trục chuẩn cho biểu đồ cột/đường. Mọi biểu đồ BẮT BUỘC khai báo trục X và Y (xem luật "Chart Axis Labels"):
 * nhãn hiển thị lấy từ `common.chartAxis.<kind>` để đơn vị luôn thống nhất toàn dự án.
 */
export type ChartAxisKind =
  | "month"
  | "people"
  | "year"
  | "billionVnd"
  | "percent"
  | "progress"
  | "marginPercent"
  | "billionVndPercent";
