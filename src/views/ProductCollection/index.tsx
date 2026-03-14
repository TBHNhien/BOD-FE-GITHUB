'use client'

import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import { useEffect } from 'react'

import Breadcrumb from '@/components/layout/breadcrumb'
import ProductCard from '@/components/products/ProductCard'

import { ProductsCampaign } from '@/constants/data'
import ProductDetail from './components/ProductDetail'

const Index = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)

  useEffect(() => {
    setCrumb({
      name: 'Campaign',
      pathname: '#',
    })
  }, [setCrumb])

  return (
    <div className="w-full bg-[#FFF8F5]">
      <div className="container-page flex flex-col gap-4 !px-4 !py-4 lg:!py-6 xl1226:!px-0 ">
        <Breadcrumb />
        <section id="product-collection">
          <ProductDetail />
        </section>

        <section id="product" className="py-4 pt-2 lg:py-6">
          <ProductCard 
            title="Sản phẩm áp dụng" 
            showTag 
            showSeeMore 
            data={ProductsCampaign}
          />
        </section>
      </div>
    </div>
  )
}

export default Index
