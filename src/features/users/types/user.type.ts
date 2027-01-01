import type { UserSalutation } from "@/shared/types/user-salutation";

export interface UserListItem {
  id: number;
  username: string;
  email: string;
  salutation: UserSalutation | null;
  firstName: string;
  lastName: string;
  fullName: string;
  phoneNumber: string | null;
  status: boolean;
  roleName: string | null;
  createdAt: string | null;
}

export interface UserListResult {
  items: UserListItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface UserListParams {
  q?: string;
  status?: boolean;
  roleId?: number;
  page: number;
  pageSize: number;
}

export interface UserRoleRef {
  name: string;
  normalizedName: string;
}

export interface UserDetail {
  id: number;
  username: string;
  email: string;
  salutation: UserSalutation | null;
  firstName: string;
  lastName: string;
  fullName: string;
  phoneNumber: string | null;
  status: boolean;
  avatarFileId: number | null;
  userRoles: UserRoleRef[];
  createdAt: string | null;
}

export interface UserCreatePayload {
  username?: string;
  email: string;
  salutation?: UserSalutation | null;
  firstName: string;
  lastName?: string | null;
  password: string;
  confirmPassword: string;
  status: boolean;
  roleIds: number[];
  phoneNumber: string | null;
  avatarId: null;
}

export interface UserUpdatePayload {
  salutation?: UserSalutation | null;
  firstName: string;
  lastName?: string | null;
  status: boolean;
  roleIds: number[];
  phoneNumber: string | null;
}
