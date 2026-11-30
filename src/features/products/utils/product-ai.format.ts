import { numberToNumericText, numericTextToNumber } from "@/shared/utils/numeric-text";

const TOKENS_PER_UNIT = 1_000_000;

const roundCost = (value: number): number => Math.round(value * 1_000_000) / 1_000_000;

export const estimateUsageCost = ({
  inputTokens,
  cachedInputTokens,
  outputTokens,
  inputPricePerMillion,
  cachedInputPricePerMillion,
  outputPricePerMillion,
}: {
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  inputPricePerMillion: number | null;
  cachedInputPricePerMillion: number | null;
  outputPricePerMillion: number | null;
}): number | null => {
  const hasAnyPrice =
    inputPricePerMillion !== null ||
    cachedInputPricePerMillion !== null ||
    outputPricePerMillion !== null;
  if (!hasAnyPrice) return null;
  const total =
    inputTokens * (inputPricePerMillion ?? 0) +
    cachedInputTokens * (cachedInputPricePerMillion ?? 0) +
    outputTokens * (outputPricePerMillion ?? 0);
  return roundCost(total / TOKENS_PER_UNIT);
};

export const formatAiMoney = (amount: number, currency: string): string => {
  const code = currency.trim().toUpperCase();
  const isVnd = code === "VND";
  return new Intl.NumberFormat(isVnd ? "vi-VN" : "en-US", {
    style: "currency",
    currency: code,
    minimumFractionDigits: isVnd ? 0 : 2,
    maximumFractionDigits: isVnd ? 0 : 6,
  }).format(amount);
};

export const formatUsageDate = (usageDate: string): string =>
  usageDate.split("-").reverse().join("/");

export const priceToFormText = (value: number | null): string => numberToNumericText(value);

export const formTextToOptionalNumber = (raw: string): number | null => numericTextToNumber(raw);
