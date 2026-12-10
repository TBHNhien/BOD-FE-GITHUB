/**
 * Tên trục chuẩn cho biểu đồ cột/đường. Mọi biểu đồ BẮT BUỘC khai báo trục X và Y (xem luật "Chart Axis Labels"):
 * nhãn hiển thị lấy từ `common.chartAxis.<kind>` để đơn vị luôn thống nhất toàn dự án.
 */
export type ChartAxisKind =
  | "month"
  | "people"
  | "count"
  | "year"
  | "billionVnd"
  | "millionVnd"
  | "percent"
  | "progress"
  | "marginPercent"
  | "billionVndPercent"
  /** Không hiện tên trục (chỉ khi đơn vị/ý nghĩa đã nằm sẵn trong tiêu đề thẻ). */
  | "none";
