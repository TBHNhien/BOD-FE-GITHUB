'use client'

import { useEffect } from 'react'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import ProductDetail from './components/ProductDetail'
import Breadcrumb from '@/components/layout/breadcrumb'
import ProductCard from '@/components/products/ProductCard'

const Index = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)
  
  useEffect(() => {
    setCrumb({
      name: '{Tên collection}',
      pathname: '#',
    })
  }, [setCrumb])

  return (
    <div className="w-full bg-[#FFF8F5]">
      <div className="container-page flex min-h-[100vh] flex-col gap-4 py-4">
        <Breadcrumb />
        <section id="product-collection">
          <ProductDetail />
        </section>

        <section id='product'>
          <ProductCard 
            title='Sản phẩm áp dụng'
            showTag
            showSeeMore
          />
        </section>
      </div>
    </div>
  )
}
    
export default Index
