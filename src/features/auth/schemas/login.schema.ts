import { z } from "zod";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";

const emailField = z
  .string()
  .trim()
  .min(1, "validation.auth.enterYourWorkEmail")
  .max(256, "validation.auth.emailMustBeAtMost256Characters")
  .regex(EMAIL_PATTERN, "validation.auth.invalidEmailFormat");

export const loginSchema = z.object({
  email: emailField,
  password: z
    .string()
    .min(1, "validation.auth.enterYourPassword")
    .max(32, "validation.auth.passwordMustBeAtMost32Characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const changePasswordSchema = z
  .object({
    email: emailField,
    currentPassword: z
      .string()
      .min(1, "validation.auth.enterYourCurrentPassword")
      .max(32, "validation.auth.passwordMustBeAtMost32Characters"),
    newPassword: z
      .string()
      .min(1, "validation.auth.enterANewPassword")
      .max(32, "validation.auth.passwordMustBeAtMost32Characters"),
    confirmPassword: z
      .string()
      .min(1, "validation.auth.reEnterTheNewPassword")
      .max(32, "validation.auth.passwordMustBeAtMost32Characters"),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword && data.currentPassword && data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["newPassword"],
        message: "validation.auth.theNewPasswordMustDifferFromThe",
      });
    }
    if (data.newPassword && data.confirmPassword && data.confirmPassword !== data.newPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "validation.auth.thePasswordsDoNotMatch",
      });
    }
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
