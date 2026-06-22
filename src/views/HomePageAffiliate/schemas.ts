import { z } from 'zod'

const urlRegex = /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i
const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{4}$/, 'Mã xác minh phải gồm 4 chữ số')

export const socialLinkSchema = z.object({
  platform: z.string(),
  url: z
    .string()
    .min(1, 'Vui lòng nhập đường dẫn.')
    .regex(
      urlRegex,
      'Đường dẫn không hợp lệ. Vui lòng nhập link trang cá nhân của bạn.'
    ),
})

export const addLinkUrlSchema = z
  .string()
  .min(1, 'Vui lòng nhập đường dẫn.')
  .regex(
    urlRegex,
    'Đường dẫn không hợp lệ. Vui lòng nhập link trang cá nhân của bạn.'
  )

export const affiliateEmailSchema = z.object({
  email: z
    .string()
    .min(1, 'Vui lòng nhập Email liên hệ')
    .email('Vui lòng nhập đúng định dạng Email'),
})

export const affiliateOtpSchema = z.object({
  otp: otpSchema,
})

export const affiliateFormSchema = z.object({
  links: z
    .array(socialLinkSchema)
    .min(1, 'Vui lòng liên kết ít nhất một nền tảng'),
  fullName: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập họ và tên')
    .max(50, 'Tối đa 50 ký tự'),
  phoneNumber: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập số điện thoại')
    .max(11, 'Tối đa 11 ký tự')
    .regex(/^(03|05|07|08|09)\d{8}$/, 'Số điện thoại không hợp lệ'),
  email: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập Email liên hệ')
    .email('Vui lòng nhập đúng định dạng Email'),
  otp: otpSchema,
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: 'Vui lòng đồng ý điều khoản để tiếp tục.' }),
  }),
})

export const createLinkSchema = (validate?: (url: string) => string | null) => {
  return z.object({
    url: z
      .string()
      .min(1, 'Vui lòng nhập đường dẫn.')
      .url('Đường dẫn không hợp lệ. Vui lòng nhập link trang cá nhân của bạn.')
      .superRefine((url, ctx) => {
        if (!validate) return

        const error = validate(url)
        if (!error) return

        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: error,
        })
      }),
  })
}

export const platformValidators: Record<
  string,
  (url: string) => string | null
> = {
  Facebook: (url) => {
    if (!url.includes('facebook.com') && !url.includes('fb.com')) {
      return 'Đường dẫn này không đúng định dạng nền tảng đã chọn.'
    }
    return null
  },
  Instagram: (url) => {
    if (!url.includes('instagram.com') && !url.includes('ig.com')) {
      return 'Đường dẫn này không đúng định dạng nền tảng đã chọn.'
    }
    return null
  },
  Tiktok: (url) => {
    if (!url.includes('tiktok.com')) {
      return 'Đường dẫn này không đúng định dạng nền tảng đã chọn.'
    }
    return null
  },
  Youtube: (url) => {
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      return 'Đường dẫn này không đúng định dạng nền tảng đã chọn.'
    }
    return null
  },
  X: (url) => {
    if (!url.includes('twitter.com') && !url.includes('x.com')) {
      return 'Đường dẫn này không đúng định dạng nền tảng đã chọn.'
    }
    return null
  },
  Other: (url) => {
    return null
  },
}

export const getPlatformValidator = (platformName: string) => {
  return platformValidators[platformName]
}

export type AffiliateFormData = z.infer<typeof affiliateFormSchema>
export type SocialLink = z.infer<typeof socialLinkSchema>
