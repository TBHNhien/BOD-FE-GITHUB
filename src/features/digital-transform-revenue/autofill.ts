import { randomInt } from "@/shared/utils/autofill.utils";
import { emptyDxMonths, emptyDxNotes } from "./utils/dx-province-year.utils";

export const buildRandomDxProvinceYearForm = (): {
  months: string[];
  notesByMonth: string[];
  notes: string;
} => {
  const months: string[] = emptyDxMonths();
  const notesByMonth: string[] = emptyDxNotes();
  for (let i = 0; i < 12; i += 1) {
    if (randomInt(0, 2) === 0) continue;
    months[i] = String(randomInt(1, 25) * 50_000_000);
  }
  const hasAny = months.some((value) => value !== "");
  if (!hasAny) {
    months[randomInt(0, 11)] = String(randomInt(1, 25) * 50_000_000);
  }
  return {
    months,
    notesByMonth,
    notes: "Doanh thu chuyển đổi số — dữ liệu kiểm thử cục bộ.",
  };
};
