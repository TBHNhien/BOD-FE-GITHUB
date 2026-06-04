export interface ProductInterface {
  id: number
  name: string
  shortName: string
  sku: string
  slug: string
  description: string
  sellingPrice: number
  originalPrice: number
  discount: number
  promotion: ProductPromotion
  stockQuantity: number
  stockThreshold: number
  soldQuantity: number
  isActive: boolean
  productType: string
  kind: string
  image: Image
  createdAt: string
  defaultImageUrl?: string
  updatedAt: string
  documentIds: any[]
  categories: Category[]
  giftProducts?: any[]
  selectAll?: boolean
}

export interface Promotion {
  promotionId: number
  promotionName: string
  discountedPrice: number
  discountPercent: number
  isEnabled: boolean
  isSelectable: boolean
  startAt: string
  endAt: string
}

export interface Image {
  id: number
  desktopUrl: string
  desktopUrlEn: string
  mobileUrl: string
  mobileUrlEn: string
  isDefault: boolean
}

export interface ProductDocument {
  url: string
  isDefault: boolean
  createdAt?: string
  createdBy?: {
    id: number
    fullName: string | null
  }
}

export interface ProductDetailInterface {
  id: number
  slug: string
  basicInfo: BasicInfo
  salesInfo: SalesInfo
  nutritionInfo: NutritionInfo
  shipInfo: ShipInfo
}

export interface BasicInfo {
  isActive: boolean
  name: string
  sku: string
  manufacturer: string
  unit: string
  description: string
  createdAt: string
  updatedAt: string
  category: Category
  images: ImageProductDetail[]
}

export interface Category {
  id: number
  name: string
  description: string
  isActive: boolean
  code: string
  image: string | null
  priority: number
  slug: string
}

export interface ImageProductDetail {
  url?: string
  id: number
  desktopUrl: string
  desktopUrlEn: string
  mobileUrl: string
  mobileUrlEn: string
  isDefault: boolean
}

export interface SalesInfo {
  discountPrice: number
  soldQuantity: number
  originalPrice: number
  sellingPrice: number
  commissionRate: number
  stockQuantity: number
  stockThreshold: number
  promotion: ProductPromotion | null
}

export interface ProductPromotion {
  promotionId: number
  promotionName: string
  discountedPrice: number
  discountPercent: number
  isEnabled: boolean
  isSelectable: boolean
  startAt: string
  endAt: string
}

export interface NutritionInfo {
  ingredients: string
  uses: string
  usageInstructions: string
  notes: string
  storageInstructions: string
  manufacturerInfo: string
  documents: ProductDocument[]
}

export interface ShipInfo {
  length: number
  width: number
  height: number
  weight: number
}
