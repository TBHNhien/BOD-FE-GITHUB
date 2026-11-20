"use client";

import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  AI_CUSTOMER_STAGES,
  AI_PROVIDERS,
  AI_USAGE_PERIODS,
} from "../constants/ai-usage.constants";
import type { AiUsageFilterParams } from "../types/ai-usage.type";

export const aiUsageSearchParsers = {
  q: parseAsString.withDefault(""),
  period: parseAsStringLiteral(AI_USAGE_PERIODS).withDefault("month"),
  stage: parseAsStringLiteral(AI_CUSTOMER_STAGES),
  productId: parseAsString.withDefault(""),
  provider: parseAsStringLiteral(AI_PROVIDERS),
};

/** Bộ lọc dùng chung cho các màn AI — kỳ, giai đoạn, sản phẩm, nhà cung cấp nằm trên URL. */
export const useAiUsageSearchParams = () => {
  const [params, setParams] = useQueryStates(aiUsageSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const apiParams: AiUsageFilterParams = {
    period: params.period,
    stage: params.stage ?? undefined,
    productId: params.productId || undefined,
    provider: params.provider ?? undefined,
    q: params.q || undefined,
  };

  return { params, setParams, apiParams };
};

export type AiUsageSearchParams = ReturnType<typeof useAiUsageSearchParams>["params"];
export type SetAiUsageSearchParams = ReturnType<typeof useAiUsageSearchParams>["setParams"];
