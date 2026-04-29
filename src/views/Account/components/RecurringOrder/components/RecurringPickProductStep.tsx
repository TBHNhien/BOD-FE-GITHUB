import { useIsMobile } from '@/hook/useIsMobile'
import { ProductInterface } from '@/interface/product'

import ProductCard from '@/components/products/ProductCard'

interface RecurringPickProductStepProps {
  productList?: ProductInterface[]
  loadingProducts?: boolean
  hasMore?: boolean
  onLoadMoreProducts?: () => void
}

const RecurringPickProductStep = ({
  productList,
  loadingProducts,
  hasMore,
  onLoadMoreProducts,
}: RecurringPickProductStepProps) => {
  const isMobile = useIsMobile()

  
  return (
    <>
      <ProductCard
        data={productList}
        isLoading={loadingProducts}
        cardClassName={!isMobile && 'min-w-[224px] min-h-[328px]'}
        discountClassName={'w-[40px] lg:w-[50px] h-[60px] lg:h-[76px]'}
        imageHeight={224}
        showTotal={false}
        showSeeMore={true}
        onSeeMore={onLoadMoreProducts}
        hasMore={hasMore}
      />
    </>
  )
}

export default RecurringPickProductStep
