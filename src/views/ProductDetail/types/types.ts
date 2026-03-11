export interface Category {
    id: number
    name: string
    description: string
    code: string
    image: string | null
    priority: number
}

export interface ProductImage {
    url: string
    isDefault: boolean
}

export interface ProductGallery {
    image: ProductImage[]
    stockQuantity: number
}

export interface ProductDetail {
    id: number
    slug: string
    basicInfo: {
        isActive: boolean
        name: string
        sku: string
        manufacturer: string
        unit: string
        description: string
        category: Category | null
        images: ProductImage[]
    }
    salesInfo: {
        originalPrice: number
        sellingPrice: number
        commissionRate: number
        stockQuantity: number
        stockThreshold: number
    }
    nutritionInfo: {
        ingredients: string
        uses: string
        usageInstructions: string
        notes: string
        storageInstructions: string
        manufacturerInfo: string
        documentUrl: string
    }
}


