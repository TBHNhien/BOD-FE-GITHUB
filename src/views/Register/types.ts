import { z } from 'zod'

export interface RegisterByOtpPayload {
  phoneNumber: string
  verificationToken: string
  password: string
  confirmPassword: string
  firstName?: string | null
  lastName?: string | null
  email?: string | null
}

export type Step = 'phone' | 'otp' | 'password'

export type RegisterModalProps = {
    open: boolean
    onClose: () => void
    onSwitchToLogin?: () => void
    onRegisterByOtp?: (payload: RegisterByOtpPayload) => void
}

export type OtpFormValues = {
  otpCode: string
}

export const otpSchema = z.object({
  otpCode: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập mã OTP.')
    .regex(/^\d+$/, 'Mã OTP chỉ được chứa số.')
    .length(4, 'Mã xác thực không chính xác. Vui lòng nhập lại.')
})

export const phoneSchema = z.object({
  phone: z
    .string()
    .min(1, 'Vui lòng nhập số điện thoại.')
    .regex(/^0\d{9,10}$/, 'Số điện thoại không hợp lệ. Vui lòng nhập lại.'),
})

export const passwordSchema = z
  .object({
    email: z.string().email('Email không hợp lệ').optional().or(z.literal('')),
    password: z
      .string()
      .min(7, 'Mật khẩu tối thiểu 7 ký tự')
      .max(16, 'Mật khẩu tối đa 16 ký tự')
      .regex(/[A-Z]/, 'Ít nhất 1 ký tự viết hoa')
      .regex(/[^A-Za-z0-9]/, 'Ít nhất 1 ký tự đặc biệt'),
    confirmPassword: z.string().min(1, 'Vui lòng nhập lại mật khẩu'), 
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Mật khẩu nhập lại không khớp',
    path: ['confirmPassword'],
  })

export type PhoneForm = z.infer<typeof phoneSchema> 
export type PasswordForm = z.infer<typeof passwordSchema>
export type OtpForm = z.infer<typeof otpSchema>