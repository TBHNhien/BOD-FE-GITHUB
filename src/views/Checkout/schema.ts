import { z } from 'zod';

export const checkoutCustomerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, 'Vui lòng nhập họ và tên'),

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
  })
  .superRefine((data, ctx) => {
    if (!data.isRedInvoice) return;

    if (!data.companyName) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['companyName'],
        message: 'Vui lòng nhập tên công ty',
      });
    }

    if (!data.taxCode) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['taxCode'],
        message: 'Vui lòng nhập mã số thuế',
      });
    }

    if (!data.companyAddress) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['companyAddress'],
        message: 'Vui lòng nhập địa chỉ công ty',
      });
    }

    if (!data.invoiceEmail) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['invoiceEmail'],
        message: 'Vui lòng nhập email nhận hoá đơn',
      });
    } else {
      const emailCheck = z.string().email('Email nhận hoá đơn không hợp lệ');
      const result = emailCheck.safeParse(data.invoiceEmail);

      if (!result.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['invoiceEmail'],
          message: 'Email nhận hoá đơn không hợp lệ',
        });
      }
    }
  });

export type CheckoutCustomerFormValues = z.infer<typeof checkoutCustomerSchema>;