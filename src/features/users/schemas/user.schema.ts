import { USER_SALUTATIONS } from "@/shared/types/user-salutation";
import type { Path } from "react-hook-form";
import { z } from "zod";
import type { UserCreatePayload, UserDetail, UserUpdatePayload } from "../types/user.type";

const NULL_CHAR = /\0/;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,32}$/;
const VN_MOBILE_PATTERN = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

const optionalPhone = z
  .string()
  .trim()
  .refine(
    (value) => value.length === 0 || VN_MOBILE_PATTERN.test(value),
    "validation.users.thePhoneNumberMustBeAValid",
  );

const baseFields = {
  salutation: z.enum(USER_SALUTATIONS, { error: "validation.users.invalidSalutation" }).nullable(),
  firstName: z
    .string()
    .trim()
    .min(1, "validation.users.enterTheFirstName")
    .max(64, "validation.users.firstNameMustBeAtMost64")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.companyExpenses.theNameContainsInvalidCharacters",
    ),
  lastName: z
    .string()
    .trim()
    .max(64, "validation.users.lastNameMustBeAtMost64")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.users.theLastNameContainsInvalidCharacters",
    ),
  phoneNumber: optionalPhone,
  roleId: z.string().trim().min(1, "validation.users.selectExactlyOneRole"),
  status: z.boolean(),
};

export const userCreateSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, "validation.auth.enterAnEmail")
      .email("validation.crm.invalidEmail")
      .max(256, "validation.auth.emailMustBeAtMost256Characters"),
    password: z
      .string()
      .min(8, "validation.users.passwordMustBeAtLeast8Characters")
      .max(32, "validation.auth.passwordMustBeAtMost32Characters")
      .regex(
        PASSWORD_PATTERN,
        "validation.users.requiresUppercaseLowercaseNumberAndSpecialCharacter",
      ),
    confirmPassword: z.string().min(1, "validation.users.confirmThePassword"),
    ...baseFields,
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "validation.users.theConfirmationPasswordDoesNotMatch",
    path: ["confirmPassword"],
  });

export const userUpdateSchema = z.object(baseFields);

export type UserCreateFormValues = z.infer<typeof userCreateSchema>;
export type UserUpdateFormValues = z.infer<typeof userUpdateSchema>;

export const USER_CREATE_DEFAULTS: UserCreateFormValues = {
  email: "",
  salutation: null,
  firstName: "",
  lastName: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",
  roleId: "",
  status: true,
};

export const USER_UPDATE_DEFAULTS: UserUpdateFormValues = {
  salutation: null,
  firstName: "",
  lastName: "",
  phoneNumber: "",
  roleId: "",
  status: true,
};

export const USER_CREATE_FIELD_MAP: Record<string, Path<UserCreateFormValues>> = {
  Email: "email",
  Salutation: "salutation",
  FirstName: "firstName",
  LastName: "lastName",
  Password: "password",
  ConfirmPassword: "confirmPassword",
  PhoneNumber: "phoneNumber",
  RoleIds: "roleId",
  Status: "status",
};

export const USER_UPDATE_FIELD_MAP: Record<string, Path<UserUpdateFormValues>> = {
  Salutation: "salutation",
  FirstName: "firstName",
  LastName: "lastName",
  PhoneNumber: "phoneNumber",
  RoleIds: "roleId",
  Status: "status",
};

export const toUserUpdateFormValues = (
  record: UserDetail,
  roleId: number | null,
): UserUpdateFormValues => ({
  salutation: record.salutation ?? null,
  firstName: record.firstName,
  lastName: record.lastName,
  phoneNumber: record.phoneNumber ?? "",
  roleId: roleId ? String(roleId) : "",
  status: record.status,
});

export const toUserCreatePayload = (values: UserCreateFormValues): UserCreatePayload => ({
  email: values.email.trim(),
  salutation: values.salutation,
  firstName: values.firstName.trim(),
  lastName: values.lastName.trim() || null,
  password: values.password,
  confirmPassword: values.confirmPassword,
  status: values.status,
  roleIds: [Number(values.roleId)],
  phoneNumber: values.phoneNumber.trim() || null,
  avatarId: null,
});

export const toUserUpdatePayload = (values: UserUpdateFormValues): UserUpdatePayload => ({
  salutation: values.salutation,
  firstName: values.firstName.trim(),
  lastName: values.lastName.trim(),
  status: values.status,
  roleIds: [Number(values.roleId)],
  phoneNumber: values.phoneNumber.trim() || null,
});
