import type { Path } from "react-hook-form";
import { z } from "zod";
import type { UserCreatePayload, UserDetail, UserUpdatePayload } from "../types/user.type";

const NULL_CHAR = /\0/;
const USERNAME_PATTERN = /^[A-Za-z0-9_]+$/;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,32}$/;
const VN_MOBILE_PATTERN = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

const optionalPhone = z
  .string()
  .trim()
  .refine(
    (value) => value.length === 0 || VN_MOBILE_PATTERN.test(value),
    "Số điện thoại phải là di động Việt Nam hợp lệ.",
  );

const baseFields = {
  firstName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên.")
    .max(64, "Tên tối đa 64 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  lastName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ.")
    .max(64, "Họ tối đa 64 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Họ chứa ký tự không hợp lệ."),
  phoneNumber: optionalPhone,
  managerId: z.string().trim().min(1, "Vui lòng chọn người quản lý."),
  roleId: z.string().trim().min(1, "Vui lòng chọn đúng một vai trò."),
  status: z.boolean(),
};

export const userCreateSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tên đăng nhập.")
      .max(64, "Tên đăng nhập tối đa 64 ký tự.")
      .regex(USERNAME_PATTERN, "Chỉ gồm chữ ASCII, số hoặc dấu gạch dưới.")
      .refine((value) => !NULL_CHAR.test(value), "Tên đăng nhập chứa ký tự không hợp lệ."),
    email: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập email.")
      .email("Email không hợp lệ.")
      .max(256, "Email tối đa 256 ký tự."),
    password: z
      .string()
      .min(8, "Mật khẩu tối thiểu 8 ký tự.")
      .max(32, "Mật khẩu tối đa 32 ký tự.")
      .regex(
        PASSWORD_PATTERN,
        "Cần chữ hoa, chữ thường, số, ký tự đặc biệt; không chứa khoảng trắng.",
      ),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu."),
    ...baseFields,
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp.",
    path: ["confirmPassword"],
  });

export const userUpdateSchema = z.object(baseFields);

export type UserCreateFormValues = z.infer<typeof userCreateSchema>;
export type UserUpdateFormValues = z.infer<typeof userUpdateSchema>;

export const USER_CREATE_DEFAULTS: UserCreateFormValues = {
  username: "",
  email: "",
  firstName: "",
  lastName: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",
  managerId: "",
  roleId: "",
  status: true,
};

export const USER_UPDATE_DEFAULTS: UserUpdateFormValues = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  managerId: "",
  roleId: "",
  status: true,
};

export const USER_CREATE_FIELD_MAP: Record<string, Path<UserCreateFormValues>> = {
  Username: "username",
  Email: "email",
  FirstName: "firstName",
  LastName: "lastName",
  Password: "password",
  ConfirmPassword: "confirmPassword",
  PhoneNumber: "phoneNumber",
  ManagerId: "managerId",
  RoleIds: "roleId",
  Status: "status",
};

export const USER_UPDATE_FIELD_MAP: Record<string, Path<UserUpdateFormValues>> = {
  FirstName: "firstName",
  LastName: "lastName",
  PhoneNumber: "phoneNumber",
  ManagerId: "managerId",
  RoleIds: "roleId",
  Status: "status",
};

export const toUserUpdateFormValues = (
  record: UserDetail,
  roleId: number | null,
): UserUpdateFormValues => ({
  firstName: record.firstName,
  lastName: record.lastName,
  phoneNumber: record.phoneNumber ?? "",
  managerId: record.managerId && record.managerId > 0 ? String(record.managerId) : "",
  roleId: roleId ? String(roleId) : "",
  status: record.status,
});

export const toUserCreatePayload = (values: UserCreateFormValues): UserCreatePayload => ({
  username: values.username.trim(),
  email: values.email.trim(),
  firstName: values.firstName.trim(),
  lastName: values.lastName.trim(),
  password: values.password,
  confirmPassword: values.confirmPassword,
  managerId: Number(values.managerId),
  status: values.status,
  roleIds: [Number(values.roleId)],
  phoneNumber: values.phoneNumber.trim() || null,
  avatarId: null,
});

export const toUserUpdatePayload = (values: UserUpdateFormValues): UserUpdatePayload => ({
  firstName: values.firstName.trim(),
  lastName: values.lastName.trim(),
  managerId: Number(values.managerId),
  status: values.status,
  roleIds: [Number(values.roleId)],
  phoneNumber: values.phoneNumber.trim() || null,
});
