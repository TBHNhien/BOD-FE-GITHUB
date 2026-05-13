import { useEffect, useMemo, useRef } from 'react'
import { useIsMobile } from '@/hook/useIsMobile'
import { ProductInterface } from '@/interface/product'

import ProductCard from '@/components/products/ProductCard'

import { RecurringItemInterface } from '../type'

interface RecurringPickProductStepProps {
  productList?: ProductInterface[]
  selectedListItem?: RecurringItemInterface[]
  loadingProducts?: boolean
  hasMore?: boolean
  onLoadMoreProducts?: () => void
  onChangeQuantity?: (item: ProductInterface, quantity: number) => void
  onViewDetailProduct?: (product: ProductInterface) => void
}

const RecurringPickProductStep = ({
  productList,
  selectedListItem = [],
  loadingProducts,
  hasMore,
  onLoadMoreProducts,
  onChangeQuantity,
  onViewDetailProduct,
}: RecurringPickProductStepProps) => {
  const isMobile = useIsMobile()
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  const selectedQuantities = useMemo(() => {
    const qtyMap: Record<number, number> = {}
    selectedListItem.forEach((item) => {
      qtyMap[item.id] = item.quantity
    })
    return qtyMap
  }, [selectedListItem])

  useEffect(() => {
    const target = loadMoreRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0]
        if (first.isIntersecting && hasMore && !loadingProducts) {
          onLoadMoreProducts?.()
        }
      },
      {
        root: null,
        rootMargin: '300px',
        threshold: 0,
      }
    )

    observer.observe(target)
    return () => {
      observer.disconnect()
    }
  }, [hasMore, loadingProducts, onLoadMoreProducts])

  return (
    <div className="flex flex-col gap-4 ">
      <ProductCard
        data={productList}
        isLoading={loadingProducts}
        cardClassName={!isMobile ? 'min-w-[224px] min-h-[328px]' : undefined}
        discountClassName={'w-[40px] lg:w-[50px] h-[60px] lg:h-[76px]'}
        imageHeight={224}
        showTotal={false}
        showSeeMore={false}
        skeleton={isMobile ? 4 : 12}
        hasMore={hasMore}
        showQuantitySelector={true}
        selectedQuantities={selectedQuantities}
        onQuantityChange={onChangeQuantity}
        onViewDetailProduct={onViewDetailProduct}
        hideDiscountPrice={true}
      />

      <div ref={loadMoreRef} className="h-8" />

      {loadingProducts && (productList?.length || 0) > 0 && (
        <p className="py-3 text-center text-sm text-[#737373]">
          Đang tải thêm...
        </p>
      )}
    </div>
  )
}

export default RecurringPickProductStep
