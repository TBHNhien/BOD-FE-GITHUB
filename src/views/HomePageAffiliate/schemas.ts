import { z } from 'zod'

export const socialLinkSchema = z.object({
  platform: z.string(),
  url: z
    .string()
    .min(1, 'Vui lòng nhập đường dẫn.')
    .regex(
      /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i,
      'Đường dẫn không hợp lệ. Vui lòng nhập link trang cá nhân của bạn.'
    ),
})

export const addLinkUrlSchema = z
  .string()
  .min(1, 'Vui lòng nhập đường dẫn.')
  .regex(
    /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i,
    'Đường dẫn không hợp lệ. Vui lòng nhập link trang cá nhân của bạn.'
  )

export const affiliateEmailSchema = z.object({
  email: z
    .string()
    .min(1, 'Vui lòng nhập Email liên hệ')
    .email('Vui lòng nhập đúng định dạng Email'),
})

export const affiliateOtpSchema = z.object({
  otp: z
    .string()
    .min(1, 'Mã xác minh Email là bắt buộc')
    .regex(/^\d+$/, 'Mã xác minh không hợp lệ')
    .length(6, 'Mã xác minh không hợp lệ'),
})

export const affiliateFormSchema = z.object({
  links: z
    .array(socialLinkSchema)
    .min(1, 'Vui lòng liên kết ít nhất một nền tảng'),
  fullName: z
    .string()
    .min(1, 'Vui lòng nhập họ và tên')
    .max(50, 'Tối đa 50 ký tự'),
  email: z
    .string()
    .min(1, 'Vui lòng nhập Email liên hệ')
    .email('Vui lòng nhập đúng định dạng Email'),
  otp: z
    .string()
    .min(1, 'Mã xác minh Email là bắt buộc')
    .regex(/^\d+$/, 'Mã xác minh không hợp lệ')
    .length(6, 'Mã xác minh không hợp lệ'),
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: 'Vui lòng đồng ý điều khoản để tiếp tục.' }),
  }),
})

export type AffiliateFormData = z.infer<typeof affiliateFormSchema>
export type SocialLink = z.infer<typeof socialLinkSchema>
