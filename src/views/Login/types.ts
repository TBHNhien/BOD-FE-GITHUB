import { z } from 'zod'

export interface LoginFormData {
  phoneNumber: string
  password: string
}

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'Vui lòng nhập số điện thoại.')
    .regex(
      /^(03|05|07|08|09)[0-9]{8}$/,
      'Số điện thoại không hợp lệ (phải bắt đầu bằng 03, 05, 07, 08 hoặc 09 và đủ 10 số)'
    ),
  password: z
    .string()
    .min(1, 'Vui lòng nhập mật khẩu.')
    .min(7, 'Mật khẩu tối thiểu 7 ký tự.')
    .max(16, 'Mật khẩu tối đa 16 ký tự')
    .regex(/^\S+$/, 'Mật khẩu không được chứa khoảng trắng')
    .regex(
      /^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]+$/,
      'Mật khẩu chỉ được chứa chữ Latinh, số và ký tự đặc biệt'
    ),
})

export type LoginFormValues = z.infer<typeof loginSchema>
