export interface ProductInterface {
    id: number
    name: string
    sku: string
    slug: string
    description: string
    sellingPrice: number
    discount: number
    stockQuantity: number
    stockThreshold: number
    soldQuantity: number
    isActive: boolean
    productType: string
    kind: string
    defaultImageUrl: any
    documentIds: any[]
}

export interface ProductDetailInterface {
  id: number
  slug: string
  basicInfo: BasicInfo
  salesInfo: SalesInfo
  nutritionInfo: NutritionInfo
}

export interface BasicInfo {
  isActive: boolean
  name: string
  sku: string
  manufacturer: string
  unit: string
  description: string
  category: Category
  images: ImageProductDetail[]
}

export interface Category {
  id: number
  name: string
  description: string
  code: string
  image: any
  priority: number
}

export interface ImageProductDetail {
  url: string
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
}

export interface NutritionInfo {
  ingredients: string
  uses: string
  usageInstructions: string
  notes: string
  storageInstructions: string
  manufacturerInfo: string
  documentUrl: any
}
