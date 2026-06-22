
export interface PromotionInterface {
    id: number;
    name: string;
    code: string;
    slug: string;
    image: string;
    productCount: number;
    from: string;
    to: string;
    status: string;
}

export interface PromotionImage {
    id: number;
    desktopUrl: string;
    desktopUrlEn: string;
    mobileUrl: string;
    mobileUrlEn: string;
    isDefault: boolean;
}

export interface PromotionProduct {
    productId: number;
    name: string;
    slug: string;
    sku: string;
    sellingPrice: number;
    originalPrice: number;
    stockQuantity: number;
    image: PromotionImage;
    giftId?: number;
    quantity?: number;
    isEnabled?: boolean;
    total?: any;
}

export interface PromotionOperation {
    type: string;
    products?: PromotionProduct[];
    giftProducts?: PromotionProduct[];
    selectAll?: boolean;
    note: string;
}

export interface PromotionRule {
    ruleType: string;
    products?: PromotionProduct[];
    comboProducts?: PromotionProduct[];
    required: boolean;
}

export interface PromotionCondition {
    required: boolean;
    matchedType: string;
    rules: PromotionRule[];
}

export interface PromotionSpecification {
    id: number;
    promotionId: number;
    applyOnlyOnce: boolean;
    operations: PromotionOperation[];
    conditions: PromotionCondition[];
}

export interface PromotionDetail {
    id: number;
    name: string;
    code: string;
    slug: string;
    description: string;
    images: {
        destopUrl: string[];
        mobileUrl: string[];
    };
    from: string;
    to: string;
    status: string;
    specifications: PromotionSpecification[];
}

export interface PromotionPayload {
    code?: string
    basketId?: string
    phoneNumber?: string
}