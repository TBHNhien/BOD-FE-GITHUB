import { formatDecimal } from "@/shared/utils/format.utils";

/** Positive, finite values produce visible slices; AOP expense legends can opt into the same filter. */
export const hasDonutValue = (value: number | null | undefined): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

/** Prefer the percentage supplied by the API; missing data never becomes a fabricated zero. */
export const formatDonutShare = (percentage: number | null | undefined): string | undefined =>
  typeof percentage === "number" && Number.isFinite(percentage)
    ? `${formatDecimal(percentage)}%`
    : undefined;

/** FE fallback for chart sources without a percentage field; an empty total (0) reads as `0,0%`, never blank. */
export const calculateDonutShare = (
  value: number | null | undefined,
  total: number,
): string | undefined => {
  if (typeof value !== "number" || !Number.isFinite(value) || !Number.isFinite(total))
    return undefined;
  if (total <= 0) return formatDonutShare(0);
  return formatDonutShare((value / total) * 100);
};
