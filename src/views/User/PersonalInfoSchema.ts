import { z } from 'zod'

export const personalInfoSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Vui lòng nhập họ và tên.')
    .max(50, 'Họ và tên không được vượt quá 50 ký tự.'),
  gender: z.enum(['male', 'female', 'other'], {
    required_error: 'Vui lòng chọn giới tính.',
  }),
  birthDate: z.string().min(1, 'Vui lòng chọn ngày sinh.'),
  phone: z.string(),
  email: z.string().min(1, 'Vui lòng nhập email.').email('Email không hợp lệ.'),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
})

export type PersonalInfoForm = z.infer<typeof personalInfoSchema>
