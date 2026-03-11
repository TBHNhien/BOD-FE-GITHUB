import { z } from "zod";

export const addressSchema = z.object({
    name: z.string().min(1, "Vui lòng nhập họ và tên"),
    phone: z
        .string()
        .min(9, "Số điện thoại không hợp lệ")
        .max(11, "Số điện thoại không hợp lệ"),

    city: z.string().min(1, "Chọn tỉnh / thành"),
    district: z.string().min(1, "Chọn quận / huyện"),
    ward: z.string().min(1, "Chọn phường / xã"),

    address: z.string().min(1, "Nhập địa chỉ cụ thể"),

    type: z.enum(["home", "company"]),
    isDefault: z.boolean(),
});

export type AddressFormValues = z.infer<typeof addressSchema>;