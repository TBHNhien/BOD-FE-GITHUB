import { z } from "zod";

export const leadSchema = z.object({
    name: z
        .string()
        .min(1, "Vui lòng nhập họ tên"),

    email: z
        .string()
        .min(1, "Vui lòng nhập email")
        .email("Email không hợp lệ"),

    comment: z
        .string()
        .min(1, "Vui lòng nhập bình luận"),

    remember: z.boolean().default(false),
});

export type LeadFormValues = z.infer<typeof leadSchema>;