import { z } from "zod";

const linkSchema = z.object({
  partnerId: z.number().int().positive(),
  partnerName: z.string(),
  relationType: z
    .string()
    .trim()
    .min(1, "validation.partners.selectThePartnerSRole")
    .max(50, "validation.partners.roleMustBeAtMost50Characters"),
  notes: z.string().trim().max(2000, "validation.companyExpenses.noteMustBeAtMost2000"),
});

/** BE từ chối cặp (đối tác, vai trò) trùng — chặn trước ở form để báo lỗi đúng dòng. */
export const partnerLinksSchema = z
  .object({ items: z.array(linkSchema) })
  .superRefine((value, ctx) => {
    const seen = new Set<string>();
    value.items.forEach((item, index) => {
      const key = `${item.partnerId}|${item.relationType.trim()}`;
      if (seen.has(key)) {
        ctx.addIssue({
          code: "custom",
          path: ["items", index, "relationType"],
          message: "validation.partners.thisPartnerIsAlreadyLinkedWithThis",
        });
      }
      seen.add(key);
    });
  });

export type PartnerLinksFormValues = z.infer<typeof partnerLinksSchema>;
