import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";
import type { PartnerContact, PartnerContactPayload } from "../types/partner-contact.type";

export const partnerContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ và tên.")
    .max(200, "Họ và tên tối đa 200 ký tự."),
  title: z.string().trim().max(100, "Chức danh tối đa 100 ký tự."),
  phone: z.string().trim().max(32, "Số điện thoại tối đa 32 ký tự."),
  email: z
    .string()
    .trim()
    .max(254, "Email tối đa 254 ký tự.")
    .refine((value) => !value || EMAIL_PATTERN.test(value), "Email không hợp lệ."),
  notes: z.string().trim().max(500, "Ghi chú tối đa 500 ký tự."),
});

export type PartnerContactFormValues = z.infer<typeof partnerContactSchema>;

export const contactDraftSchema = partnerContactSchema
  .extend({
    clientId: z.string(),
    name: z.string().trim().max(200, "Họ và tên tối đa 200 ký tự."),
  })
  .superRefine((value, context) => {
    if (isContactDraftFilled(value) && !value.name) {
      context.addIssue({ code: "custom", path: ["name"], message: "Vui lòng nhập họ và tên." });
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
