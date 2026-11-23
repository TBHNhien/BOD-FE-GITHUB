export interface UserListItem {
  id: number;
  username: string;
  email: string;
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
  firstName: string;
  lastName: string;
  fullName: string;
  phoneNumber: string | null;
  managerId: number | null;
  status: boolean;
  userRoles: UserRoleRef[];
  createdAt: string | null;
}

export interface UserCreatePayload {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  managerId: number;
  status: boolean;
  roleIds: number[];
  phoneNumber: string | null;
  avatarId: null;
}

export interface UserUpdatePayload {
  firstName: string;
  lastName: string;
  managerId: number;
  status: boolean;
  roleIds: number[];
  phoneNumber: string | null;
}
