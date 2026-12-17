import { z } from "zod";
import { NONE_SELECT_VALUE } from "../constants/product.constants";

const isValidHttpUrl = (raw: string): boolean => {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const isValidOptionalOwnerId = (raw: string): boolean => {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === NONE_SELECT_VALUE) {
    return true;
  }
  return /^[1-9]\d*$/.test(trimmed);
};

export const productSchema = z.object({
  initialCost: z
    .string()
    .regex(/^\d{0,15}$/)
    .optional(),
  code: z.string().trim().max(100, "Mã sản phẩm tối đa 100 ký tự."),
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên sản phẩm.")
    .max(200, "Tên sản phẩm tối đa 200 ký tự."),
  status: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn trạng thái sản phẩm.")
    .max(50, "Trạng thái tối đa 50 ký tự."),
  pricingModel: z.string().trim().max(100, "Mô hình định giá tối đa 100 ký tự."),
  ownerUserId: z
    .string()
    .trim()
    .refine(isValidOptionalOwnerId, "ID người phụ trách phải là số nguyên dương."),
  demoUrl: z
    .string()
    .trim()
    .max(2048, "Đường dẫn Demo tối đa 2.048 ký tự.")
    .refine(
      (val) => val === "" || isValidHttpUrl(val),
      "Đường dẫn Demo phải là URL hợp lệ bắt đầu bằng http:// hoặc https://.",
    ),
  description: z.string().trim().max(2000, "Mô tả sản phẩm tối đa 2.000 ký tự."),
  industryIds: z
    .array(z.number().int().positive())
    .refine((ids) => new Set(ids).size === ids.length, "Lĩnh vực bị chọn trùng."),
  partnerIds: z
    .array(z.number().int().positive())
    .refine((ids) => new Set(ids).size === ids.length, "Đối tác bị chọn trùng."),
});

export type ProductFormValues = z.infer<typeof productSchema>;
