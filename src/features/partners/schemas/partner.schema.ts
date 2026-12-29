import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";

const optionalText = (max: number, message: string) => z.string().trim().max(max, message);

export const partnerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.partners.enterThePartnerName")
    .max(200, "validation.partners.partnerNameMustBeAtMost200"),
  partnerType: z
    .string()
    .trim()
    .min(1, "validation.partners.selectThePartnerType")
    .max(50, "validation.partners.partnerTypeMustBeAtMost50"),
  status: z
    .string()
    .trim()
    .min(1, "validation.partners.selectAStatus")
    .max(50, "validation.partners.statusMustBeAtMost50Characters"),
  representativeName: optionalText(200, "validation.crm.representativeNameMustBeAtMost200"),
  email: z
    .string()
    .trim()
    .max(254, "validation.crm.emailMustBeAtMost254Characters")
    .refine(
      (value) => value === "" || EMAIL_PATTERN.test(value),
      "validation.partners.theEmailFormatIsIncorrect",
    ),
  phone: optionalText(32, "validation.partners.phoneNumberMustBeAtMost32"),
  address: optionalText(500, "validation.partners.addressMustBeAtMost500Characters"),
  notes: optionalText(2000, "validation.companyExpenses.noteMustBeAtMost2000"),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;
