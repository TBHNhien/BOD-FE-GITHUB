import { z } from "zod"

export const registerSchema = z
    .object({
        email: z
            .string()
            .min(1, "Email không được bỏ trống")
            .email("Email không hợp lệ"),

        password: z
            .string()
            .min(6, "Mật khẩu ít nhất 6 ký tự")
            .regex(/[A-Z]/, "Ít nhất 1 ký tự viết hoa")
            .regex(/[!@#$%^&*]/, "Ít nhất 1 ký tự đặc biệt"),
        confirmPassword: z.string()
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Mật khẩu không khớp",
        path: ["confirmPassword"]
    })

export type RegisterFormData = z.infer<typeof registerSchema>