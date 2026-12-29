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

export const SAAS_PACKAGE_PRODUCT_NONE = "__none__";

export const saasCategorySchema = z.object({
  productId: z
    .string()
    .trim()
    .refine(
      (value) => value !== "" && value !== SAAS_PACKAGE_PRODUCT_NONE && /^\d+$/.test(value),
      "validation.crm.selectAMebiosProduct",
    ),
  name: z
    .string()
    .trim()
    .min(1, "validation.saasCategories.enterThePlanName")
    .max(200, "validation.saasCategories.planNameMustBeAtMost200")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.companyExpenses.theNameContainsInvalidCharacters",
    ),
  description: z
    .string()
    .trim()
    .max(500, "validation.resourceRoles.descriptionMustBeAtMost500Characters")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.industries.theDescriptionContainsInvalidCharacters",
    ),
  price: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || MONEY_REGEX.test(value),
      "validation.saasCategories.priceMustBe0OrMore",
    ),
  billingCycle: z.enum(SAAS_BILLING_CYCLES),
  sortOrder: z
    .string()
    .trim()
    .refine(
      (value) => /^\d+$/.test(value),
      "validation.accountingDocuments.orderMustBeAWholeNumberFrom",
    ),
  isActive: z.boolean(),
});

export type SaasCategoryFormValues = z.infer<typeof saasCategorySchema>;

export const SAAS_CATEGORY_FORM_DEFAULTS: SaasCategoryFormValues = {
  productId: SAAS_PACKAGE_PRODUCT_NONE,
  name: "",
  description: "",
  price: "",
  billingCycle: "MONTHLY",
  sortOrder: "0",
  isActive: true,
};

export const SAAS_CATEGORY_FORM_FIELD_MAP: Record<string, Path<SaasCategoryFormValues>> = {
  ProductId: "productId",
  productId: "productId",
  Name: "name",
  Description: "description",
  Price: "price",
  BillingCycle: "billingCycle",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toSaasCategoryFormValues = (record: SaasCategoryRecord): SaasCategoryFormValues => ({
  productId: record.productId > 0 ? String(record.productId) : SAAS_PACKAGE_PRODUCT_NONE,
  name: record.name,
  description: record.description ?? "",
  price: record.price == null ? "" : String(record.price),
  billingCycle: record.billingCycle ?? "MONTHLY",
  sortOrder: String(record.sortOrder),
  isActive: record.isActive,
});

export const toSaasCategoryWrite = (values: SaasCategoryFormValues): SaasCategoryWritePayload => {
  const priceRaw = values.price.trim();
  return {
    productId: Number(values.productId),
    name: values.name.trim(),
    description: values.description.trim() || null,
    price: priceRaw === "" ? null : Number(priceRaw),
    billingCycle: values.billingCycle as SaasBillingCycle,
    sortOrder: Number(values.sortOrder),
    isActive: values.isActive,
  };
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
