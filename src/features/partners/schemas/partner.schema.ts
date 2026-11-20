import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";

const optionalText = (max: number, message: string) => z.string().trim().max(max, message);

export const partnerSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập mã đối tác.")
    .max(100, "Mã đối tác tối đa 100 ký tự."),
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên đối tác.")
    .max(200, "Tên đối tác tối đa 200 ký tự."),
  partnerType: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn loại đối tác.")
    .max(50, "Loại đối tác tối đa 50 ký tự."),
  status: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn trạng thái.")
    .max(50, "Trạng thái tối đa 50 ký tự."),
  contactName: optionalText(200, "Tên người liên hệ tối đa 200 ký tự."),
  email: z
    .string()
    .trim()
    .max(254, "Email tối đa 254 ký tự.")
    .refine((value) => value === "" || EMAIL_PATTERN.test(value), "Email chưa đúng định dạng."),
  phone: optionalText(32, "Số điện thoại tối đa 32 ký tự."),
  address: optionalText(500, "Địa chỉ tối đa 500 ký tự."),
  notes: optionalText(2000, "Ghi chú tối đa 2.000 ký tự."),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;
