/** Tháng thuộc kỳ lọc overview — dùng dựng ComboChart theo thời gian (giống financialTrend Dự án). */
export const monthsForOverviewPeriod = (input: {
  period: "month" | "quarter" | "year";
  month?: number;
  quarter?: number;
}): readonly number[] => {
  if (input.period === "month") {
    const month = input.month ?? 1;
    return [Math.min(12, Math.max(1, month))];
  }
  if (input.period === "quarter") {
    const quarter = Math.min(4, Math.max(1, input.quarter ?? 1));
    const start = (quarter - 1) * 3 + 1;
    return [start, start + 1, start + 2];
  }
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
};

export const formatDxTrendLabel = (year: number, month: number): string => `T${month}/${year}`;
