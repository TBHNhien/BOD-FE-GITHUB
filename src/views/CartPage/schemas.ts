import { z } from 'zod';

export const VOUCHER_MESSAGES = {
    invalid: 'Mã giảm giá không hợp lệ. Vui lòng nhập lại.',
    required: 'Vui lòng nhập mã giảm giá',
};

export const voucherSchema = z.object({
    voucherCode: z.string().min(1, VOUCHER_MESSAGES.required),
});

export type VoucherFormData = z.infer<typeof voucherSchema>;
