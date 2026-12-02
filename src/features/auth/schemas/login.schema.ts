import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";

const emailField = z
  .string()
  .trim()
  .min(1, "Vui lòng nhập email công việc.")
  .max(256, "Email tối đa 256 ký tự.")
  .regex(EMAIL_PATTERN, "Định dạng email chưa hợp lệ.");

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Vui lòng nhập mật khẩu.").max(32, "Mật khẩu tối đa 32 ký tự."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const changePasswordSchema = z
  .object({
    email: emailField,
    currentPassword: z
      .string()
      .min(1, "Vui lòng nhập mật khẩu hiện tại.")
      .max(32, "Mật khẩu tối đa 32 ký tự."),
    newPassword: z
      .string()
      .min(1, "Vui lòng nhập mật khẩu mới.")
      .max(32, "Mật khẩu tối đa 32 ký tự."),
    confirmPassword: z
      .string()
      .min(1, "Vui lòng nhập lại mật khẩu mới.")
      .max(32, "Mật khẩu tối đa 32 ký tự."),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword && data.currentPassword && data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["newPassword"],
        message: "Mật khẩu mới phải khác mật khẩu hiện tại.",
      });
    }
    if (data.newPassword && data.confirmPassword && data.confirmPassword !== data.newPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Mật khẩu nhập lại không khớp.",
      });
    }
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
