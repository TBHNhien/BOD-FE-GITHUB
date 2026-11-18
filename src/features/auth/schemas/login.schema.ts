import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email công việc.")
    .max(256, "Email tối đa 256 ký tự.")
    .regex(EMAIL_PATTERN, "Định dạng email chưa hợp lệ."),
  password: z.string().min(1, "Vui lòng nhập mật khẩu.").max(32, "Mật khẩu tối đa 32 ký tự."),
  roleKey: z.enum(["bod", "viewer"]).optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
