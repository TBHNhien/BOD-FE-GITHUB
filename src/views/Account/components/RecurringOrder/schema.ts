import { add } from 'date-fns'
import { z } from 'zod'
import { FrequencyEnum } from './type'

export const informationRecurringOrderSchema = z
  .object({
    fullName: z.string().trim().min(1, 'Vui lòng nhập họ và tên'),

    phone: z
      .string()
      .trim()
      .min(1, 'Vui lòng nhập số điện thoại')
      .regex(/^(0|\+84)[0-9]{9,10}$/, 'Số điện thoại không hợp lệ'),

    email: z
      .string()
      .trim()
      .min(1, 'Vui lòng nhập email')
      .email('Email không hợp lệ'),

    isRedInvoice: z.boolean().default(false),

    companyName: z.string().trim().optional(),
    taxCode: z.string().trim().optional(),
    isTaxCodeVerified: z.boolean().default(false),
    companyAddress: z.string().trim().optional(),
    invoiceEmail: z.string().trim().optional(),
    city: z.string().min(1, 'Chọn tỉnh / thành'),
    ward: z.string().min(1, 'Chọn phường / xã'),
    address: z
      .string()
      .min(1, 'Nhập địa chỉ cụ thể')
      .max(255, 'Địa chỉ không được vượt quá 255 ký tự'),
    note: z.string().trim().optional(),
    interval: z
      .number()
      .min(1, 'Vui lòng nhập chu kỳ lặp lại')
      .refine((val) => val > 0, 'Chu kỳ lặp lại phải là số lớn hơn 0'),
    frequency: z.string().trim().min(1, 'Vui lòng chọn tần suất lặp lại'),
    timeZone: z.string().trim().min(1, 'Vui lòng nhập múi giờ'),
    theseDays: z.array(z.string()),
    theseHours: z.number().min(0, 'Vui lòng chọn giờ').max(23, 'Giờ không hợp lệ'),
    theseMinutes: z.number().min(0, 'Vui lòng chọn phút').max(59, 'Phút không hợp lệ'),
  })
  .superRefine((data, ctx) => {
    if (data.frequency !== FrequencyEnum.Daily && data.theseDays.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['theseDays'],
        message: 'Vui lòng chọn ngày',
      })
    }
    if (!data.isRedInvoice) return

    if (!data.companyName) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['companyName'],
        message: 'Vui lòng nhập tên công ty',
      })
    }

    if (!data.taxCode) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['taxCode'],
        message: 'Vui lòng nhập mã số thuế',
      })
    }

    if (!data.companyAddress) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['companyAddress'],
        message: 'Vui lòng nhập địa chỉ công ty',
      })
    }

    if (!data.invoiceEmail) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['invoiceEmail'],
        message: 'Vui lòng nhập email nhận hoá đơn',
      })
    } else {
      const emailCheck = z.string().email('Email nhận hoá đơn không hợp lệ')
      const result = emailCheck.safeParse(data.invoiceEmail)

      if (!result.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['invoiceEmail'],
          message: 'Email nhận hoá đơn không hợp lệ',
        })
      }
    }
  })

export type InformationRecurringOrderFormValues = z.infer<
  typeof informationRecurringOrderSchema
>
