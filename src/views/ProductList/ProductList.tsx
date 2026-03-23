'use client'

import { useEffect } from 'react'
import { ProductsCampaign, SORT_TAGS } from '@/constants/data'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'

import CategoryFilter from '@/components/categoryFilter/CategoryFilter'
import Breadcrumb from '@/components/layout/breadcrumb'
import ProductCard from '@/components/products/ProductCard'
import TagSelector from '@/components/tag/TagSelector'

interface Props {
  slug: string
}

const ProductList = (props: Props) => {
  const { slug } = props
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)
  useEffect(() => {
    setCrumb({
      name: `${slug}`,
      pathname: '',
    })
  }, [setCrumb])
  return (
    <div className="w-full bg-[#FFF8F5] py-3">
      <div className="container-page flex min-h-[100vh] flex-col gap-4 py-3">
        <Breadcrumb />
        <div className="flex w-full gap-5">
          <div className="w-[21.5%]">
            <CategoryFilter />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <p className="text-sm font-normal text-[#0A0A0A]">
              Có 16 kết quả cho "<strong>Trứng</strong>"
            </p>
            <div className="flex h-[32px] w-full items-center justify-between">
              <p className="font-nunito text-sm text-[#0A0A0A]">Sắp xếp theo</p>
              <div className="flex items-center justify-end gap-2">
                <TagSelector tags={SORT_TAGS} />
              </div>
            </div>
            <ProductCard
              data={ProductsCampaign}
              cardClassName="w-[224px] h-[328px]"
              discountClassName="w-[40px] lg:w-[50px] h-[60px] lg:h-[76px] -top-[2px]"
              showSeeMore
              showTotal={false}
              imageHeight={224}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductList
