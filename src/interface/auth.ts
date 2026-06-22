export interface UserInterface {
  refreshToken: string
  accessToken: string
  expiresIn: number
  user: User
  id?: number
}

export interface GetRanksResponse {
  data: Rank
  message: string | null
  success: boolean
  errors: any[]
  errorCode: string | null
}

export interface User {
  id: number
  code?: string
  firstName?: string
  lastName?: string
  fullName?: string
  phone?: string
  email?: string
  userName?: string
  avatar?: string
  sex?: boolean | null
  dateOfBirth?: string | null
  province?: string | null
  district?: string | null
  ward?: string | null
  address?: string | null
  rank?: Rank | null
  createdSource?: string
  createdTime?: string
  lastOrder?: string
  lastActivity?: string | null
  isActivated?: boolean
  lockoutEnabled?: boolean
  phoneNumberConfirmed?: boolean
  createdStoreId?: number | null
  roles?: string[]
  isHavePassword?: boolean
  userOAuths?: string[]
  ssoProviders?: string[]
  statistics?: UserStatistics
  defaultAddress?: DefaultAddress
  defaultPaymentMethod?: DefaultPaymentMethod
}

export interface AffiliateInfo {
  id?: number;
  code?: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  status: string;
  emailConfirmed?: boolean;
  agreedToTerms?: boolean;
  registeredAt?: string;
  approvedAt?: string | null;
  acceptedAt?: string | null;
  rejectedAt?: string | null;
  rejectReason?: string | null;
  contractUrl?: string | null;
  socialChannels?: SocialChannels;
}

export interface AddressTamp {
  address: string
  fullAddress: string
  province: string
  ward: string
  lat: string
  long: string
}

export interface Rank {
  nextRank?: RankDetail | null
  currentRank?: RankDetail | null
  pointToLevelup?: number
  downRankDate?: string | null
  freePoint?: number
  expiringPoint?: number
  userId?: number | null
  userPhone?: string
  point?: number
  accumulationPoint?: number
}

export interface RankDetail {
  id: number
  ratio: number
  name: string
  medalIcon: string
  requiredPoint: number
  bonusPointPercentage: number
  discountBillPercentage: number
  privileges: string
  upgradeConditions: string
}

export interface NextRank {
  name: string
  medalIcon: string
  requiredPoint: number
}


export interface DefaultAddress {
  id: number
  receiverName: string
  phone: string
  fullAddress: string
  lat: string
  long: string
  isDefault: boolean
  addressType: string
}

export interface DefaultPaymentMethod {
  type: string
  maskedNumber: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
  user: User
}

export interface UserStatistics {
  totalSpend: number
  totalOrders: number
  returnedOrders: number
  cancelledOrders: number
}

export interface UserRegister {
  token: string,
  phone: string,
  email: string,
  fullName: string,
  password: string
}

export interface UserForgotPassword {
  token: string,
  phone: string,
  newPassword: string,
  confirmPassword: string
}

export interface AddressInfo {
  fullAddress: string
  address: string
  wardId: number
  ward: string
  provinceId: number
  province: string
  phone: string
  isDefault: boolean
  customerName: string
  addressType: string
  lat: string
  long: string
}


export interface CollaboratorsInterface {
  id: number
  fullName: string
  email: string
  status: string
  agreedToTerms: boolean
  socialChannels: SocialChannels
}

export interface ContractInfo  {
  contractNumber: string
  signedDate: string
  fullName: string
  phoneNumber: string
  email: string
  collaboratorCode: string
  referralCode?: string
}

export interface SocialChannels {
  facebook: any[]
  youtube: Youtube[]
  instagram: any[]
  x: any[]
  tiktok: any[]
  other: any[]
}

export interface Youtube {
  id: number
  url: string
}
