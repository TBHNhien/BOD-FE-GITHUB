import { z } from "zod";

const MAX_PERCENT = 100;
const PERCENT_SCALE = 100;

/** % hoa hồng dạng chuỗi chuẩn (`"3.33"`), `""` = chưa nhập. */
export const commissionPercentSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || (Number(value) >= 0 && Number(value) <= MAX_PERCENT),
    "validation.common.commissionCannotExceed100OfTheContract",
  );

/** Tiền hoa hồng (làm tròn đồng) = giá trị hợp đồng × % ÷ 100. */
export const commissionAmountOf = (percent: string, baseValue: number): string =>
  percent === "" ? "" : String(Math.round((baseValue * Number(percent)) / 100));

/** % hoa hồng (tối đa 2 số lẻ) = số tiền ÷ giá trị hợp đồng × 100. */
export const commissionPercentOf = (amount: string, baseValue: number): string =>
  amount === ""
    ? ""
    : String(Math.round((Number(amount) / baseValue) * 100 * PERCENT_SCALE) / PERCENT_SCALE);

/** Giá trị form → số gửi BE; `null` = chưa nhập. */
export const commissionPercentToApi = (percent: string | undefined): number | null =>
  percent ? Number(percent) : null;
