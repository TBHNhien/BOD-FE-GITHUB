import { z } from "zod";

export const addressSchema = z.object({
    name: z
    .string()
    .min(1, "Vui lòng nhập họ và tên")
    .refine((value) => value.length >= 2 && value.length <= 50, {
        message: "Họ và tên phải từ 2 đến 50 ký tự.",
    }),
    phone: z
        .string()
        .min(1, "Vui lòng nhập số điện thoại.")
        .min(9, "Số điện thoại không hợp lệ")
        .max(11, "Số điện thoại không hợp lệ"),

    city: z.string().min(1, "Chọn tỉnh / thành"),
    ward: z.string().min(1, "Chọn phường / xã"),

    address: z
        .string()
        .min(1, "Nhập địa chỉ cụ thể")
        .max(255, "Địa chỉ không được vượt quá 255 ký tự"),

    type: z.enum(["home", "company"]),
    isDefault: z.boolean(),
});

export type AddressFormValues = z.infer<typeof addressSchema>;