export interface UpdateProfilePayload {
  fullName?: string | null,
  email?: string | null,
  avatar?: string | null,
  dateOfBirth?: string | null,
  sex?: boolean | null,
  phone?: string | null,
}

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}