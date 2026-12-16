import { formatDecimal } from "@/shared/utils/format.utils";

/** Prefer the percentage supplied by the API; missing data never becomes a fabricated zero. */
export const formatDonutShare = (percentage: number | null | undefined): string | undefined =>
  typeof percentage === "number" && Number.isFinite(percentage)
    ? `${formatDecimal(percentage)}%`
    : undefined;

/** FE fallback for chart sources without a percentage field; denominator must be known and positive. */
export const calculateDonutShare = (
  value: number | null | undefined,
  total: number,
): string | undefined => {
  if (typeof value !== "number" || !Number.isFinite(value) || !Number.isFinite(total) || total <= 0)
    return undefined;
  return formatDonutShare((value / total) * 100);
};
