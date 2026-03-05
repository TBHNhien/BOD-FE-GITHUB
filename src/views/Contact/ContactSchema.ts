import { z } from "zod";


export const contactSchema = z.object({
    fullName: z.string().min(1, "Vui lòng nhập họ và tên"),
    phone: z.string().regex(/^(?:\+84|0)[0-9]{9}$/, "Số điện thoại không hợp lệ"),
    email: z.string().email("Email không hợp lệ"),
    message: z.string().min(1, "Vui lòng nhập nội dung"),
})

export type ContactFormValues = z.infer<typeof contactSchema>;