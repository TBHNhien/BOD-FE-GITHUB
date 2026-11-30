import { z } from "zod";
import { numericTextToNumber } from "@/shared/utils/numeric-text";
import { PRODUCT_AI_MODEL_STATUS } from "../types/product-ai.type";

const isOptionalMoney = (raw: string): boolean => {
  if (!raw.trim()) return true;
  const value = numericTextToNumber(raw);
  return value !== null && value >= 0;
};

const moneyField = (label: string) =>
  z.string().refine(isOptionalMoney, `${label} phải là số không âm.`);

export const productAiModelSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên hiển thị của AI.")
    .max(200, "Tên hiển thị tối đa 200 ký tự."),
  provider: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập nhà cung cấp.")
    .max(100, "Nhà cung cấp tối đa 100 ký tự."),
  modelName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập mã model kỹ thuật.")
    .max(150, "Mã model tối đa 150 ký tự."),
  externalKey: z.string().trim().max(150, "Mã liên kết tối đa 150 ký tự."),
  status: z.enum([
    PRODUCT_AI_MODEL_STATUS.ACTIVE,
    PRODUCT_AI_MODEL_STATUS.INACTIVE,
    PRODUCT_AI_MODEL_STATUS.DEPRECATED,
  ]),
  description: z.string().trim().max(2000, "Mô tả tối đa 2.000 ký tự."),
  inputPricePerMillion: moneyField("Đơn giá input"),
  cachedInputPricePerMillion: moneyField("Đơn giá cached input"),
  outputPricePerMillion: moneyField("Đơn giá output"),
  currency: z
    .string()
    .trim()
    .regex(/^[A-Z]{3}$/, "Mã tiền tệ gồm đúng 3 chữ cái in hoa."),
});

export type ProductAiModelFormValues = z.infer<typeof productAiModelSchema>;

export const productAiUsageSchema = z.object({
  productAiModelId: z.string().min(1, "Vui lòng chọn AI model."),
  usageDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Vui lòng chọn ngày ghi nhận."),
  taskName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên tác vụ.")
    .max(200, "Tên tác vụ tối đa 200 ký tự."),
  requestCount: z.number().int("Số lượt gọi phải là số nguyên.").min(0, "Không được âm."),
  errorCount: z.number().int("Số lượt lỗi phải là số nguyên.").min(0, "Không được âm."),
  inputTokens: z.number().int("Số token phải là số nguyên.").min(0, "Không được âm."),
  cachedInputTokens: z.number().int("Số token phải là số nguyên.").min(0, "Không được âm."),
  outputTokens: z.number().int("Số token phải là số nguyên.").min(0, "Không được âm."),
  cost: moneyField("Chi phí"),
  notes: z.string().trim().max(2000, "Ghi chú tối đa 2.000 ký tự."),
});

export type ProductAiUsageFormValues = z.infer<typeof productAiUsageSchema>;
