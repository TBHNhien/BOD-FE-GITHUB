import { ProductInterface } from '@/interface/product'
import {
  PromotionDetail,
  PromotionOperation,
  PromotionProduct,
  PromotionSpecification,
} from '@/interface/promotion'
import { useMemo } from 'react'
import { ProductWithPromotion } from '../type'

const isProductMatched = (spec: PromotionSpecification, slug: string) => {
    return spec.conditions?.some((condition) => condition.rules?.some((rule) => {
        const comboMatched = rule.comboProducts?.some((prod) => prod.slug === slug);
        const productMatched = rule.products?.some((prod) => prod.slug === slug);
        return comboMatched || productMatched
    }))
}

const getPromotionGiftInfo = (operations?: PromotionOperation[]): Pick<ProductWithPromotion, 'giftProducts' | 'selectAll'> => {
    const giftProducts = operations?.flatMap((operation) => operation.giftProducts || []) || [];

    if(!giftProducts.length)
        return {}

    return {
        giftProducts,
        selectAll: !operations?.some((operations) => operations.selectAll === false)
    }
}

export function usePromotionProducts(products: ProductInterface[] = [], promotion?: PromotionDetail) {
    return useMemo<ProductWithPromotion[]>(() => {
        if(!promotion?.specifications?.length) 
            return products;

        return products.map((product) => {
            const matchedSpecs = promotion.specifications.filter((spec) => isProductMatched(spec, product.slug));
            const promotionInfo = getPromotionGiftInfo(matchedSpecs.flatMap((spec) => spec.operations || []));

            return {
                ...product,
                ...promotionInfo
            }
        })
    }, [products, promotion])
}