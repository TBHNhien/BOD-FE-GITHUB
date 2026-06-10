import { z } from "zod"

export const registerSchema = z
    .object({
        email: z
            .string()
            .email("Email không hợp lệ")
            .optional()
            .or(z.literal("")),
        fullName: z
            .string()
            .trim()
            .min(1, "Họ và tên không được bỏ trống")
            .min(2, "Họ và tên ít nhất 2 ký tự")
            .max(100, "Họ và tên tối đa 100 ký tự"),
        password: z
           .string()
            .min(7, "Mật khẩu ít nhất 7 ký tự")
            .max(16, "Mật khẩu tối đa 16 ký tự")
            .regex(/^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/, "Mật khẩu không được chứa ký tự không hợp lệ")
            .regex(/^\S+$/, "Mật khẩu không được chứa khoảng trắng")
            .regex(/[A-Z]/, "Ít nhất 1 ký tự viết hoa")
            .regex(/[!@#$%^&*]/, "Ít nhất 1 ký tự đặc biệt"),
        confirmPassword: z.string()
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Xác nhận mật khẩu không trùng khớp",
        path: ["confirmPassword"]
    })

export type RegisterFormData = z.infer<typeof registerSchema>
