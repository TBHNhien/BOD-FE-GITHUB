import { z } from "zod";

const linkSchema = z.object({
  productId: z.number().int().positive(),
  productCode: z.string(),
  productName: z.string(),
  relationType: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn vai trò của sản phẩm.")
    .max(50, "Vai trò tối đa 50 ký tự."),
});

/** BE từ chối cặp (sản phẩm, vai trò) trùng — chặn trước ở form để báo lỗi đúng dòng. */
export const projectProductLinksSchema = z
  .object({ items: z.array(linkSchema) })
  .superRefine((value, ctx) => {
    const seen = new Set<string>();
    value.items.forEach((item, index) => {
      const key = `${item.productId}|${item.relationType.trim()}`;
      if (seen.has(key)) {
        ctx.addIssue({
          code: "custom",
          path: ["items", index, "relationType"],
          message: "Sản phẩm này đã được gắn với vai trò này trong dự án.",
        });
      }
      seen.add(key);
    });
  });

export type ProjectProductLinksFormValues = z.infer<typeof projectProductLinksSchema>;
