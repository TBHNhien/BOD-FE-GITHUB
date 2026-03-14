import { z } from "zod"

export const forgotPasswordSchema = z
    .object({
        newPassword: z
            .string()
            .min(1, "Mật khẩu không được để trống")
            .min(7, "Mật khẩu phải lớn hơn 6 ký tự")
            .max(16, "Mật khẩu tối đa 16 ký tự")
            .regex(/^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/, "Mật khẩu không được chứa ký tự không hợp lệ")
            .regex(/^\S+$/, "Mật khẩu không được chứa khoảng trắng")
            .regex(/[A-Z]/, "Ít nhất 1 ký tự viết hoa")
            .regex(/[!@#$%^&*]/, "Ít nhất 1 ký tự đặc biệt"),
        confirmPassword: z.string()
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Mật khẩu không khớp",
        path: ["confirmPassword"]
    })

export const phoneForgotPasswordSchema = z.object({
    phone: z
        .string()
        .regex(/^(03|05|07|08|09)\d{8}$/, "Số điện thoại không hợp lệ"),
})

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
export type PhoneForgotPasswordFormData = z.infer<typeof phoneForgotPasswordSchema>