export const AUTH_PURPOSE = {
  REGISTER: 'Register',
  LOGIN: 'Login',
  RESET_PASSWORD: 'ResetPassword',
  GOOGLE_REGISTER: 'GoogleRegister',
  FACEBOOK_REGISTER: 'FacebookRegister',
} as const;

export type AuthPurpose = typeof AUTH_PURPOSE[keyof typeof AUTH_PURPOSE];
