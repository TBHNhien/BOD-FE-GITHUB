export interface UserInterface {
  refresh: string
  access: string
  expiresIn: number
  user: User
}

export interface User {
  id: number
  firstName: string
  lastName: string
  fullName: string
  phone: string
  email: string
  sex: any
  userName: string
  avatar: string
  province: any
  district: any
  ward: any
  address: any
  dateOfBirth: any
  createdSource: string
  rank: any
  createdTime: string
  lockoutEnabled: boolean
  phoneNumberConfirmed: boolean
  lastOrder: string
  lastActivity: any
  isActivated: boolean
  createdStoreId: any
}

export interface UserRegister {
  token: string,
  phone: string,
  email: string,
  password: string
}

export interface UserForgotPassword {
  token: string,
  phone: string,
  newPassword: string,
  confirmPassword: string
}