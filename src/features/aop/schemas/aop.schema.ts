import { z } from "zod";

const money = z
  .string()
  .refine(
    (value) =>
      value === "" ||
      (/^\d+$/.test(value) &&
        Number.isSafeInteger(Number(value)) &&
        Number(value) <= 1_000_000_000_000),
    "Số tiền phải là số nguyên từ 0 đến 1.000 tỷ đồng.",
  );
const revenueSchema = z
  .object({
    id: z.string(),
    priceId: z.string().min(1),
    quantity: z.number().int().min(0).max(1_000_000),
    unitPrice: money.refine((value) => value !== "", "Vui lòng nhập đơn giá."),
  })
  .refine(
    (row) =>
      Number.isSafeInteger(row.quantity * Number(row.unitPrice)) &&
      row.quantity * Number(row.unitPrice) <= 1_000_000_000_000,
    { message: "Thành tiền mỗi dòng không được vượt quá 1.000 tỷ đồng.", path: ["quantity"] },
  );
export const aopPlanSchema = z.object({
  year: z.literal(2027),
  company: z.literal("mebisoft"),
  updatedAt: z.iso.datetime().nullable(),
  months: z
    .array(
      z.object({
        month: z.number().int().min(1).max(12),
        expenses: z
          .record(z.string(), money)
          .refine(
            (values) =>
              Object.keys(values).every((key) =>
                ["salary", "operations", "infrastructure", "commission", "other"].includes(key),
              ),
            "Nhóm chi phí không hợp lệ.",
          ),
        revenues: z.array(revenueSchema),
        note: z.string().max(2000),
      }),
    )
    .length(12),
});
export type AopPlan = z.infer<typeof aopPlanSchema>;
export type AopMonth = AopPlan["months"][number];
