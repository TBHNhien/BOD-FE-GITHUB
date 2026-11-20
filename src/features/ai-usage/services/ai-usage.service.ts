import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  AiAlertRule,
  AiAlertRulesPayload,
  AiBudgetOverview,
  AiProductBudgetPayload,
  AiProductUsageDetail,
  AiProductUsageRow,
  AiProviderUsage,
  AiUsageFilterParams,
  AiUsageOverview,
} from "../types/ai-usage.type";

export const getAiUsageOverview = (params: AiUsageFilterParams, options?: RequestOptions) =>
  callApi<AiUsageOverview>(ApiRouters.AI_USAGE.OVERVIEW, params, "get", options);

export const getAiProductUsageList = (params: AiUsageFilterParams, options?: RequestOptions) =>
  callApi<AiProductUsageRow[]>(ApiRouters.AI_USAGE.PRODUCTS, params, "get", options);

export const getAiProductUsageDetail = (
  productId: string,
  params: AiUsageFilterParams,
  options?: RequestOptions,
) =>
  callApi<AiProductUsageDetail>(
    ApiRouters.AI_USAGE.PRODUCT_DETAIL(productId),
    params,
    "get",
    options,
  );

export const getAiProviderUsage = (params: AiUsageFilterParams, options?: RequestOptions) =>
  callApi<AiProviderUsage>(ApiRouters.AI_USAGE.PROVIDERS, params, "get", options);

export const getAiBudgetOverview = (
  params: Pick<AiUsageFilterParams, "q">,
  options?: RequestOptions,
) => callApi<AiBudgetOverview>(ApiRouters.AI_USAGE.BUDGETS, params, "get", options);

export const updateAiProductBudget = (productId: string, payload: AiProductBudgetPayload) =>
  callApi<null>(ApiRouters.AI_USAGE.PRODUCT_BUDGET(productId), payload, "put");

export const updateAiAlertRules = (payload: AiAlertRulesPayload) =>
  callApi<AiAlertRule[]>(ApiRouters.AI_USAGE.ALERT_RULES, payload, "put");
