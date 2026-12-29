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
  name: z
    .string()
    .trim()
    .min(1, "validation.products.enterTheProductName")
    .max(200, "validation.products.productNameMustBeAtMost200"),
  status: z
    .string()
    .trim()
    .min(1, "validation.products.selectTheProductStatus")
    .max(50, "validation.partners.statusMustBeAtMost50Characters"),
  pricingModel: z.string().trim().max(100, "validation.products.pricingModelMustBeAtMost100"),
  ownerUserId: z
    .string()
    .trim()
    .refine(isValidOptionalOwnerId, "validation.products.thePersonInChargeIdMustBe"),
  demoUrl: z
    .string()
    .trim()
    .max(2048, "validation.products.demoLinkMustBeAtMost2")
    .refine(
      (val) => val === "" || isValidHttpUrl(val),
      "validation.products.theDemoLinkMustBeAValid",
    ),
  description: z.string().trim().max(2000, "validation.products.productDescriptionMustBeAtMost2"),
  industryIds: z
    .array(z.number().int().positive())
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "validation.products.anIndustryIsSelectedTwice",
    ),
  partnerIds: z
    .array(z.number().int().positive())
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "validation.products.aPartnerIsSelectedTwice",
    ),
});

export type ProductFormValues = z.infer<typeof productSchema>;
