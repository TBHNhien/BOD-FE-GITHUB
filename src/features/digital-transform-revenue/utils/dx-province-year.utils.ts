import type { DxRevenueBatchItem, DxRevenueItem } from "../types/digital-transform-revenue.type";
import { dxPeriodStart, normalizeDxAmount } from "./dx-year-grid.utils";

export interface DxProvinceYearCard {
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  totalRevenue: number;
  monthCount: number;
  /** amount[0]=T1 … amount[11]=T12; "" = chưa nhập */
  months: string[];
  notesByMonth: string[];
  recordIds: (number | null)[];
}

export const emptyDxMonths = (): string[] => Array.from({ length: 12 }, () => "" as string);

export const emptyDxNotes = (): string[] => Array.from({ length: 12 }, () => "" as string);

export const groupRecordsByProvince = (
  year: number,
  records: readonly DxRevenueItem[],
): DxProvinceYearCard[] => {
  const map = new Map<number, DxProvinceYearCard>();

  for (const record of records) {
    const [recordYear, recordMonth] = record.periodStart.split("-");
    if (Number(recordYear) !== year) continue;
    const month = Number(recordMonth);
    if (!Number.isInteger(month) || month < 1 || month > 12) continue;

    let card = map.get(record.provinceId);
    if (!card) {
      card = {
        provinceId: record.provinceId,
        provinceCode: record.provinceCode,
        provinceName: record.provinceName,
        totalRevenue: 0,
        monthCount: 0,
        months: emptyDxMonths(),
        notesByMonth: emptyDxNotes(),
        recordIds: Array.from({ length: 12 }, () => null),
      };
      map.set(record.provinceId, card);
    }

    const index = month - 1;
    card.months[index] = normalizeDxAmount(record.revenue);
    card.notesByMonth[index] = record.notes ?? "";
    card.recordIds[index] = record.id;
    card.totalRevenue += record.revenue;
    card.monthCount += 1;
  }

  return [...map.values()].sort((a, b) => b.totalRevenue - a.totalRevenue);
};

export const toProvinceYearBatchItems = (input: {
  provinceId: number;
  year: number;
  months: readonly string[];
  notesByMonth: readonly string[];
  baselineMonths: readonly string[];
  baselineNotes: readonly string[];
}): DxRevenueBatchItem[] => {
  const items: DxRevenueBatchItem[] = [];
  const notes = input.notesByMonth;
  const baselineNotes = input.baselineNotes;

  input.months.forEach((raw, index) => {
    const baseline = input.baselineMonths[index] ?? "";
    const note = (notes[index] ?? "").trim();
    const baselineNote = (baselineNotes[index] ?? "").trim();
    const amount = raw.trim();
    if (amount === baseline && note === baselineNote) return;

    items.push({
      provinceId: input.provinceId,
      periodStart: dxPeriodStart(input.year, index + 1),
      revenue: amount === "" ? null : Number(amount) || 0,
      notes: note || null,
    });
  });

  return items;
};
