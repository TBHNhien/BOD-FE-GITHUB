import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email công việc.")
    .regex(EMAIL_PATTERN, "Định dạng email chưa hợp lệ."),
  password: z.string().min(4, "Mật khẩu tối thiểu 4 ký tự."),
  roleKey: z.enum(["bod", "viewer"]),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
