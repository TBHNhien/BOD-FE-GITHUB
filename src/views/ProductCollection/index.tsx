'use client'

import Breadcrumb from '@/components/layout/breadcrumb'
import SpinLoader from '@/components/loading/SpinLoader'
import { ProductInterface } from '@/interface/product'
import { PromotionDetail } from '@/interface/promotion'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import { useEffect, useState } from 'react'
import ProductDetail from './components/ProductDetail'
import { usePromotionProducts } from './hook/usePromotionProducts'

type ProductParams = {
  pageParam?: number
  categoryParam?: number
  append?: boolean
}

interface Props {
  data: PromotionDetail
  productList?: ProductInterface[]
}

const Index = (props: Props) => {
  const { data, productList } = props;
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)
  const products = usePromotionProducts(productList, data)

  const [showPageLoader, setShowPageLoader] = useState(true)


  useEffect(() => {
    setCrumb({
      name: data.name,
      pathname: '#',
    })
  }, [setCrumb, data.name])

  useEffect(() => {
    setShowPageLoader(false)
  }, [])

  return(
    <>
      <main className="w-full bg-[#FFF8F5]">
        <div className="container-page flex flex-col gap-4 !px-4 !py-4 lg:!py-6 xl1226:!px-0">
          <Breadcrumb />

          <section id="product-collection">
            <ProductDetail data={data} productList={products} />
          </section>
        </div>
      </main>
      <SpinLoader visible={showPageLoader} text="Pinky Egg" />
    </>
  )

}

export default Index