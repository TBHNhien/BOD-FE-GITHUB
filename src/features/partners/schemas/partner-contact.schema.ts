import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";
import type { PartnerContact, PartnerContactPayload } from "../types/partner-contact.type";

export const partnerContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.partners.enterTheFullName")
    .max(200, "validation.partners.fullNameMustBeAtMost200"),
  title: z.string().trim().max(100, "validation.partners.jobTitleMustBeAtMost100"),
  phone: z.string().trim().max(32, "validation.partners.phoneNumberMustBeAtMost32"),
  email: z
    .string()
    .trim()
    .max(254, "validation.crm.emailMustBeAtMost254Characters")
    .refine((value) => !value || EMAIL_PATTERN.test(value), "validation.crm.invalidEmail"),
  notes: z.string().trim().max(500, "validation.partners.noteMustBeAtMost500Characters"),
});

export type PartnerContactFormValues = z.infer<typeof partnerContactSchema>;

export const contactDraftSchema = partnerContactSchema
  .extend({
    clientId: z.string(),
    name: z.string().trim().max(200, "validation.partners.fullNameMustBeAtMost200"),
  })
  .superRefine((value, context) => {
    if (isContactDraftFilled(value) && !value.name) {
      context.addIssue({
        code: "custom",
        path: ["name"],
        message: "validation.partners.enterTheFullName",
      });
    }
  });

export type ContactDraft = z.infer<typeof contactDraftSchema>;

export const isContactDraftFilled = (value: PartnerContactFormValues) =>
  [value.name, value.title, value.phone, value.email, value.notes].some(
    (field) => field.trim().length > 0,
  );

export const newContactDraft = (): ContactDraft => ({
  clientId: crypto.randomUUID(),
  name: "",
  title: "",
  phone: "",
  email: "",
  notes: "",
});

// Tên field có namespace để không trùng id với form công ty khi mở drawer lồng nhau.
export const companyContactFormSchema = z.object({ contact: partnerContactSchema });
export type CompanyContactFormValues = z.infer<typeof companyContactFormSchema>;

export const toContactFormValues = (contact?: PartnerContact | null): PartnerContactFormValues => ({
  name: contact?.name ?? "",
  title: contact?.title ?? "",
  phone: contact?.phone ?? "",
  email: contact?.email ?? "",
  notes: contact?.notes ?? "",
});

export const toContactPayload = (values: PartnerContactFormValues): PartnerContactPayload => ({
  name: values.name.trim(),
  title: values.title.trim() || null,
  phone: values.phone.trim() || null,
  email: values.email.trim() || null,
  notes: values.notes.trim() || null,
});
