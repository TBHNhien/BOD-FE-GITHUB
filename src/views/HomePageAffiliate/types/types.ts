export interface SocialLinkItem {
  platform: string
  url: string
}

export interface AffiliateFormValues {
  fullName: string
  phoneNumber?: string
  email: string
  otp: string
  links: SocialLinkItem[]
  agreeTerms: boolean
}

export interface SendEmailOtpPayload {
  email: string
}

export interface VerifyEmailOtpPayload {
  email: string
  otpCode: string
}

export interface AffiliateRegistrationPayload {
  fullName: string
  phoneNumber: string
  email: string
  verificationToken: string
  links: SocialLinkItem[]
}

export interface RegisterSuccessProps {
  email?: string
}
