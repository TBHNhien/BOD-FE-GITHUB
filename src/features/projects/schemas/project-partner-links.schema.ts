import { z } from "zod";

const linkSchema = z.object({
  partnerId: z.number().int().positive(),
  partnerCode: z.string(),
  partnerName: z.string(),
  relationType: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn vai trò của đối tác.")
    .max(50, "Vai trò tối đa 50 ký tự."),
  notes: z.string().trim().max(2000, "Ghi chú tối đa 2.000 ký tự."),
});

/** BE từ chối cặp (đối tác, vai trò) trùng — chặn trước ở form để báo lỗi đúng dòng. */
export const projectPartnerLinksSchema = z
  .object({ items: z.array(linkSchema) })
  .superRefine((value, ctx) => {
    const seen = new Set<string>();
    value.items.forEach((item, index) => {
      const key = `${item.partnerId}|${item.relationType.trim()}`;
      if (seen.has(key)) {
        ctx.addIssue({
          code: "custom",
          path: ["items", index, "relationType"],
          message: "Đối tác này đã được gắn với vai trò này trong dự án.",
        });
      }
      seen.add(key);
    });
  });

export type ProjectPartnerLinksFormValues = z.infer<typeof projectPartnerLinksSchema>;
