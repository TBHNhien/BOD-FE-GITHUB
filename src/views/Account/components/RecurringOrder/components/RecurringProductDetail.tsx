import { ProductDetailInterface } from '@/interface/product'
import ProductInfo from '@/views/ProductDetail/Components/ProductInfo'
import { useMemo } from 'react'

import ProductGallery from '@/components/productGallery/ProductGallery'

interface RecurringProductDetailProps {
  product: ProductDetailInterface
  onBack: () => void
  onAddToList?: (item: any, quantity: number) => void;
  initialQuantity?: number;
}

const RecurringProductDetail = ({
  product,
  onBack,
  onAddToList,
  initialQuantity,
}: RecurringProductDetailProps) => {
  const defaultDocument = useMemo(() => {
    return (
      product.nutritionInfo?.documents?.find((item) => item.isDefault) ||
      product.nutritionInfo?.documents?.[0] ||
      null
    )
  }, [product.nutritionInfo])
  return (
    <>
      <section
        id="product-detail"
        className="flex w-full flex-col gap-4 rounded-[8px]  bg-white shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:flex-row md:justify-between md:gap-10 md:p-8"
      >
        <div className="w-full p-4 pb-0 md:max-w-[350px] md:flex-1 md:p-0 ipadProLarge:max-w-[588px]">
          <ProductGallery
            images={product.basicInfo.images}
            outOfStock={product.salesInfo.stockQuantity <= 0}
          />
        </div>
        <div className="w-full p-4 pt-0 md:flex-1 md:p-0">
          <ProductInfo
            productDetail={product}
            isLoading={false}
            isBuyNow={false}
            onAddToCart={() => {}}
            onBuyNow={() => {}}
            isRecurringMode={true}
            onBack={onBack}
            onAddToList={onAddToList}
            urlDeclaration={defaultDocument.url}
            initialQuantity={initialQuantity}
          />
        </div>
      </section>
    </>
  )
}

export default RecurringProductDetail
