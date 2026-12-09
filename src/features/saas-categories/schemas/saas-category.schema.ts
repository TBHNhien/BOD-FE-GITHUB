import type { Path } from "react-hook-form";
import { z } from "zod";
import { SAAS_BILLING_CYCLES } from "../constants/saas-category.constants";
import type {
  SaasBillingCycle,
  SaasCategoryRecord,
  SaasCategoryWritePayload,
} from "../types/saas-category.type";

const NULL_CHAR = /\0/;
const MONEY_REGEX = /^\d{1,17}(\.\d{1,2})?$/;

export const saasCategorySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên gói.")
      .max(200, "Tên gói tối đa 200 ký tự.")
      .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
    description: z
      .string()
      .trim()
      .max(500, "Mô tả tối đa 500 ký tự.")
      .refine((value) => !NULL_CHAR.test(value), "Mô tả chứa ký tự không hợp lệ."),
    price: z
      .string()
      .trim()
      .refine((value) => value === "" || MONEY_REGEX.test(value), "Giá phải từ 0 trở lên."),
    billingCycle: z.enum(SAAS_BILLING_CYCLES),
    sortOrder: z
      .string()
      .trim()
      .refine((value) => /^\d+$/.test(value), "Thứ tự phải là số nguyên từ 0."),
    isActive: z.boolean(),
    productIds: z.array(z.number()),
    /** Key = productId dạng string; trống = chia đều. */
    shareByProductId: z.record(z.string(), z.string().optional()),
  })
  .superRefine((values, ctx) => {
    if (values.productIds.length < 2) return;

    const filled = values.productIds
      .map((id) => ({
        id,
        raw: (values.shareByProductId[String(id)] ?? "").trim(),
      }))
      .filter((item) => item.raw.length > 0);

    if (filled.length === 0) return;

    if (filled.length !== values.productIds.length) {
      ctx.addIssue({
        code: "custom",
        path: ["shareByProductId"],
        message: "Nhập % cho mọi sản phẩm hoặc để trống tất cả để chia đều.",
      });
      return;
    }

    let total = 0;
    for (const item of filled) {
      const percent = Number(item.raw);
      if (!Number.isFinite(percent) || percent <= 0 || percent > 100) {
        ctx.addIssue({
          code: "custom",
          path: ["shareByProductId", String(item.id)],
          message: "Tỷ lệ phải lớn hơn 0 và không quá 100.",
        });
        return;
      }
      total += percent;
    }

    if (Math.abs(total - 100) > 0.001) {
      ctx.addIssue({
        code: "custom",
        path: ["shareByProductId"],
        message: "Tổng tỷ lệ phân bổ phải bằng đúng 100%.",
      });
    }
  });

export type SaasCategoryFormValues = z.infer<typeof saasCategorySchema>;

export const SAAS_CATEGORY_FORM_DEFAULTS: SaasCategoryFormValues = {
  name: "",
  description: "",
  price: "",
  billingCycle: "MONTHLY",
  sortOrder: "0",
  isActive: true,
  productIds: [],
  shareByProductId: {},
};

export const SAAS_CATEGORY_FORM_FIELD_MAP: Record<string, Path<SaasCategoryFormValues>> = {
  Name: "name",
  Description: "description",
  Price: "price",
  BillingCycle: "billingCycle",
  SortOrder: "sortOrder",
  IsActive: "isActive",
  Products: "productIds",
  ProductIds: "productIds",
};

const shareMapFromRecord = (record: SaasCategoryRecord): Record<string, string> => {
  const shares: Record<string, string> = {};
  for (const product of record.products ?? []) {
    if (product.revenueSharePercent == null) continue;
    shares[String(product.productId)] = String(product.revenueSharePercent);
  }
  return shares;
};

export const toSaasCategoryFormValues = (record: SaasCategoryRecord): SaasCategoryFormValues => ({
  name: record.name,
  description: record.description ?? "",
  price: record.price == null ? "" : String(record.price),
  billingCycle: record.billingCycle ?? "MONTHLY",
  sortOrder: String(record.sortOrder),
  isActive: record.isActive,
  productIds: (record.products ?? []).map((product) => product.productId),
  shareByProductId: shareMapFromRecord(record),
});

export const toSaasCategoryWrite = (values: SaasCategoryFormValues): SaasCategoryWritePayload => {
  const priceRaw = values.price.trim();
  const productIds = values.productIds;
  const hasCustomShares =
    productIds.length >= 2 &&
    productIds.some((id) => (values.shareByProductId[String(id)] ?? "").trim().length > 0);

  const payload: SaasCategoryWritePayload = {
    name: values.name.trim(),
    description: values.description.trim() || null,
    price: priceRaw === "" ? null : Number(priceRaw),
    billingCycle: values.billingCycle as SaasBillingCycle,
    sortOrder: Number(values.sortOrder),
    isActive: values.isActive,
  };

  if (hasCustomShares) {
    payload.products = productIds.map((productId) => ({
      productId,
      revenueSharePercent: Number((values.shareByProductId[String(productId)] ?? "").trim()),
    }));
  } else {
    payload.productIds = productIds;
  }

  return payload;
};

export const previewMonthlyEquivalent = (
  priceRaw: string,
  billingCycle: SaasBillingCycle,
): number | null => {
  const trimmed = priceRaw.trim();
  if (!trimmed || !MONEY_REGEX.test(trimmed)) return null;
  const price = Number(trimmed);
  if (!Number.isFinite(price)) return null;
  if (billingCycle === "MONTHLY") return price;
  if (billingCycle === "QUARTERLY") return price / 3;
  return price / 12;
};
