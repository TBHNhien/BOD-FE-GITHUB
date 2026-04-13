export type OtpPurpose = 'Register' | 'Login' | 'ResetPassword'

export interface SendOtpPayload {
  phoneNumber: string
  purpose: OtpPurpose
}

export interface VerifyOtpPayload {
  phoneNumber: string
  otpCode: string
  purpose: OtpPurpose
}

export interface RegisterByOtpPayload {
  phoneNumber: string
  verificationToken: string
  password: string
  confirmPassword: string
  firstName?: string | null
  lastName?: string | null
  email?: string | null
}

export type Step = 'phone' | 'otp' | 'password'

export type RegisterModalProps = {
  isOpen?: boolean
  onClose: () => void
  onSwitchToLogin?: () => void
  onRegisterByOtp?: (payload: RegisterByOtpPayload) => void
}

export type OtpFormValues = {
  otpCode: string
}