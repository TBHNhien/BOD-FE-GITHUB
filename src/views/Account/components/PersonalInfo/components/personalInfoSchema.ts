import { z } from 'zod'

export const personalInfoSchema = z.object({
  avatarUrl: z.string().url('URL ảnh đại diện không hợp lệ.').or(z.literal('')),
  fullName: z
    .string()
    .min(2, 'Họ và tên phải có ít nhất 2 ký tự.')
    .max(50, 'Họ và tên không được vượt quá 50 ký tự.'),
  gender: z.string(),
  birthDate: z
    .string()
    .refine((date) => {
      if (!date) return true;
      const dateObj = new Date(date)
      const today = new Date()
      let age = today.getFullYear() - dateObj.getFullYear()
      const monthDiff = today.getMonth() - dateObj.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateObj.getDate())) {
        age--
      }
      return age >= 16
    }, 'Bạn phải đủ 16 tuổi.'),
  phone: z.string(),
  email: z
    .string()
    .min(1, 'Email là bắt buộc')
    .email('Email không hợp lệ.'),
  password: z.string(),
})

export type PersonalInfoForm = z.infer<typeof personalInfoSchema>
