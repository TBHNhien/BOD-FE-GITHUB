import { todayInBusinessZone } from "@/shared/utils/date.utils";
import type {
  ProductAiModelFormValues,
  ProductAiUsageFormValues,
} from "../schemas/product-ai.schema";
import {
  PRODUCT_AI_MODEL_STATUS,
  type ProductAiModel,
  type ProductAiModelWritePayload,
  type ProductAiUsage,
  type ProductAiUsageWritePayload,
} from "../types/product-ai.type";
import { formTextToOptionalNumber, priceToFormText } from "./product-ai.format";

const trimToNull = (raw: string): string | null => {
  const trimmed = raw.trim();
  return trimmed ? trimmed : null;
};

export const PRODUCT_AI_MODEL_FORM_DEFAULTS: ProductAiModelFormValues = {
  name: "",
  provider: "",
  modelName: "",
  externalKey: "",
  status: PRODUCT_AI_MODEL_STATUS.ACTIVE,
  description: "",
  inputPricePerMillion: "",
  cachedInputPricePerMillion: "",
  outputPricePerMillion: "",
  currency: "USD",
};

export const toProductAiModelFormValues = (model: ProductAiModel): ProductAiModelFormValues => ({
  name: model.name,
  provider: model.provider,
  modelName: model.modelName,
  externalKey: model.externalKey ?? "",
  status: model.status,
  description: model.description ?? "",
  inputPricePerMillion: priceToFormText(model.inputPricePerMillion),
  cachedInputPricePerMillion: priceToFormText(model.cachedInputPricePerMillion),
  outputPricePerMillion: priceToFormText(model.outputPricePerMillion),
  currency: model.currency,
});

export const toProductAiModelPayload = (
  values: ProductAiModelFormValues,
): ProductAiModelWritePayload => ({
  name: values.name.trim(),
  provider: values.provider.trim(),
  modelName: values.modelName.trim(),
  externalKey: trimToNull(values.externalKey),
  status: values.status,
  description: trimToNull(values.description),
  inputPricePerMillion: formTextToOptionalNumber(values.inputPricePerMillion),
  cachedInputPricePerMillion: formTextToOptionalNumber(values.cachedInputPricePerMillion),
  outputPricePerMillion: formTextToOptionalNumber(values.outputPricePerMillion),
  currency: values.currency.trim().toUpperCase(),
});

export const buildProductAiUsageCreateDefaults = (
  defaultModelId: string,
): ProductAiUsageFormValues => ({
  productAiModelId: defaultModelId,
  usageDate: todayInBusinessZone(),
  taskName: "",
  requestCount: 0,
  errorCount: 0,
  inputTokens: 0,
  cachedInputTokens: 0,
  outputTokens: 0,
  cost: "",
  notes: "",
});

export const toProductAiUsageFormValues = (usage: ProductAiUsage): ProductAiUsageFormValues => ({
  productAiModelId: String(usage.productAiModelId),
  usageDate: usage.usageDate,
  taskName: usage.taskName,
  requestCount: usage.requestCount,
  errorCount: usage.errorCount,
  inputTokens: usage.inputTokens,
  cachedInputTokens: usage.cachedInputTokens,
  outputTokens: usage.outputTokens,
  cost: priceToFormText(usage.cost),
  notes: usage.notes ?? "",
});

export const toProductAiUsagePayload = (
  values: ProductAiUsageFormValues,
): ProductAiUsageWritePayload => ({
  productAiModelId: Number(values.productAiModelId),
  usageDate: values.usageDate,
  taskName: values.taskName.trim(),
  requestCount: values.requestCount,
  errorCount: values.errorCount,
  inputTokens: values.inputTokens,
  cachedInputTokens: values.cachedInputTokens,
  outputTokens: values.outputTokens,
  cost: formTextToOptionalNumber(values.cost),
  currency: null,
  notes: trimToNull(values.notes),
});
