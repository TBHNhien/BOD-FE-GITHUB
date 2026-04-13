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

export interface PromotionDetail{
    id: number;
    name: string;
    code: string;
    slug: string;
    description: string;
    image: string;
    from: string;
    to: string;
    status: string;
}

export interface PromotionPayload {
    code: string
    basketId: string
    phoneNumber: string
}