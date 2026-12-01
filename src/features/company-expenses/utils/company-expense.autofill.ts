import { getRandomItem, randomInt } from "@/shared/utils/autofill.utils";
import type { CompanyExpenseFormValues } from "../schemas/company-expense.schema";
import type { ExpenseCategory } from "../types/company-expense.type";

/** Số mẫu cả năm (tỷ đồng) theo dữ liệu mẫu "Cơ cấu chi phí" ở Tổng quan điều hành (1.1). */
const SAMPLE_YEARLY_BILLION: Record<ExpenseCategory, number> = {
  PERSONNEL: 4.409,
  INFRASTRUCTURE_CLOUD: 1.804,
  EQUIPMENT_IOT: 1.503,
  OPERATIONS: 1.203,
  OTHER: 1.101,
};

const OTHER_NOTES = ["Chi phí phát sinh ngoài kế hoạch", "Tiếp khách & sự kiện", "Phí pháp lý"];

export const buildCompanyExpenseAutofillValues = (): CompanyExpenseFormValues => {
  const category = getRandomItem(Object.keys(SAMPLE_YEARLY_BILLION) as ExpenseCategory[]);
  const isYear = randomInt(0, 4) === 0;
  const yearly = SAMPLE_YEARLY_BILLION[category] * 1e9;
  // Tháng = 1/12 số năm ±10%, làm tròn đến triệu đồng.
  const base = isYear ? yearly : yearly / 12;
  const amount = Math.round((base * (0.9 + randomInt(0, 20) / 100)) / 1e6) * 1e6;

  return {
    periodType: isYear ? "YEAR" : "MONTH",
    year: String(new Date().getFullYear()),
    month: isYear ? "" : String(randomInt(1, 12)),
    category,
    amount: String(amount),
    notes: category === "OTHER" ? getRandomItem(OTHER_NOTES) : "Dữ liệu mẫu autofill (local)",
  };
};
