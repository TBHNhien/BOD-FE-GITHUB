import { formatBillionVnd } from "@/shared/utils/format.utils";

export const saasMoneyInBillions = (value: number | null | undefined): number | null =>
  value == null ? null : value / 1_000_000_000;

export const formatSaasFinancialAmount = (value: number | null | undefined): string => {
  return formatBillionVnd(saasMoneyInBillions(value));
};
