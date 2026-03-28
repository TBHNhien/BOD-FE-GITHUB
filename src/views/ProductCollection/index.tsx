'use client'

import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import { useCallback, useEffect, useRef, useState } from 'react'
import Breadcrumb from '@/components/layout/breadcrumb'
import ProductCard from '@/components/products/ProductCard'
import { getProductList } from '@/actions/product'
import { ProductInterface } from '@/interface/product'
import ProductDetail from './components/ProductDetail'
import SpinLoader from '@/components/loading/SpinLoader'
import { PromotionDetail } from '@/interface/promotion'

type ProductParams = {
  pageParam?: number
  categoryParam?: number
  append?: boolean
}

interface Props {
  data: PromotionDetail;
}

const Index = (props: Props) => {
  const { data } = props;
  const PAGE_SIZE = 12
  const [products, setProducts] = useState<ProductInterface[]>([])
  const [loading, setLoading] = useState(false)
  const [hasFetched, setHasFetched] = useState(false)
  const [categoryId, setCategoryId] = useState<number | null>(null)
  const [total, setTotal] = useState<number>(0)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [showPageLoader, setShowPageLoader] = useState(true)
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)

  const sectionRef = useRef<HTMLElement | null>(null)
  const isFetchingRef = useRef(false)

  const fetchProducts = useCallback(
    async ({ pageParam = 1, categoryParam = categoryId, append = false }: ProductParams) => {
      if (isFetchingRef.current) return

      isFetchingRef.current = true
      setLoading(true)

      try {
        const res = await getProductList(pageParam, PAGE_SIZE, categoryParam ?? undefined)
        const items = res?.data?.items ?? []
        const totalItems = res?.data?.total ?? 0

        setTotal(totalItems)

        setProducts((prev) => {
          if (!append) return items

          const merged = [...prev, ...items]
          return merged.filter(
            (item, index, self) => index === self.findIndex((p) => p.id === item.id)
          )
        })

        setPage(pageParam)
        setHasMore(pageParam * PAGE_SIZE < totalItems)
      } catch (error) {
        console.error(error)
      } finally {
        isFetchingRef.current = false
        setLoading(false)
        setShowPageLoader(false)
      }
    },
    [categoryId]
  )

  useEffect(() => {
    if (hasFetched) 
      return

    const node = sectionRef.current
    if (!node) 
      return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasFetched(true)
          observer.disconnect()
        }
      },
      {
        root: null,
        rootMargin: '200px',
        threshold: 0.1,
      }
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [hasFetched])

  useEffect(() => {
    if (!hasFetched) 
      return

    fetchProducts({
      pageParam: 1,
      categoryParam: categoryId ?? undefined,
      append: false,
    })
  }, [hasFetched, categoryId, fetchProducts])

  const handleSeeMore = useCallback(async () => {
    if (loading || !hasMore) 
      return

    const nextPage = page + 1
    await fetchProducts({
      pageParam: nextPage,
      categoryParam: categoryId ?? undefined,
      append: true,
    })
  }, [loading, hasMore, page, fetchProducts, categoryId])

  useEffect(() => {
    setCrumb({
      name: `${data.name}`,
      pathname: '#',
    })
  }, [setCrumb])

  return (
    <>
      <div className="w-full bg-[#FFF8F5]">
        <div className="container-page flex flex-col gap-4 !px-4 !py-4 lg:!py-6 xl1226:!px-0 ">
          <Breadcrumb />

          <section id="product-collection">
            <ProductDetail data={data}/>
          </section>

          <section id="product" ref={sectionRef} className="py-4 pt-2 lg:py-6">
            <ProductCard
              title="Egg Gallery"
              showSeeMore
              showTag
              data={products}
              onChangeCategory={setCategoryId}
              totalProduct={total}
              onSeeMore={handleSeeMore}
              hasMore={hasMore}
              isLoading={loading}
            />
          </section>
        </div>
      </div>
      <SpinLoader visible={showPageLoader} text="Pinky Egg" />
    </>
  )
}

export default Index