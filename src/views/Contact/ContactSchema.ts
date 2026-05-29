import { z } from "zod";


export const contactSchema = z.object({
    fullName: z
        .string()
        .min(1, "Vui lòng nhập họ và tên.")
        .refine((value) => value.length >= 2 && value.length <= 50, {
            message: "Họ và tên phải từ 2 đến 50 ký tự.",
    }),
    phoneNumber: z
        .string()
        .min(1, "Vui lòng nhập số điện thoại.")
        .length(10, "Số điện thoại không hợp lệ.")
        .regex(/^0[35789]\d{8}$/, 'Số điện thoại không hợp lệ.'),
    email: z
        .string()
        .min(1, "Email không được bỏ trống.")
        .email("Email không hợp lệ."),
    message: z.string().min(1, "Vui lòng nhập nội dung."),
})

export type ContactFormValues = z.infer<typeof contactSchema>;