'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { getProductListSlug } from '@/actions/product'
import { appImages } from '@/constants/appInfo'
import { ProductInterface } from '@/interface/product'
import { Plus } from 'lucide-react'

import CreateRecurringOrderModal from './components/CreateRecurringOrderModal'
import { RecurringItemInterface } from './type'

const RecurringOrders = () => {
  const [isOpenCreateModal, setIsOpenCreateModal] = useState(false)
  const [listOrders, setListOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [productList, setProductList] = useState<ProductInterface[]>([])
  const [listItem, setListItem] = useState<RecurringItemInterface[]>([])
  const isFetchingRef = useRef(false)
  const PAGE_SIZE = 8
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchProducts = async (page: number) => {
    if (isFetchingRef.current) return
    isFetchingRef.current = true
    setLoadingProducts(true)

    try {
      const res = await getProductListSlug(page, PAGE_SIZE)
      const items = res?.data?.items ?? []

      if (items.length < PAGE_SIZE) {
        setHasMore(false)
      }

      setProductList((prev) => {
        const merged = [...prev, ...items]
        return merged.filter(
          (item, index, self) =>
            index === self.findIndex((p) => p.id === item.id)
        )
      })
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoadingProducts(false)
      isFetchingRef.current = false
    }
  }

  useEffect(() => {
    fetchProducts(1)
  }, [])

  const totalPrice = useMemo(() => {
    return listItem.reduce(
      (total, item) =>
        total + (item.sellingPrice - item.discount) * item.quantity,
      0
    )
  }, [listItem])

  const handleOpenCreateModal = () => {
    setIsOpenCreateModal(true)
  }

  const handleLoadMore = () => {
    if (hasMore && !loadingProducts) {
      const nextPage = currentPage + 1
      setCurrentPage(nextPage)
      fetchProducts(nextPage)
    }
  }

  const handleQuantityChange = useCallback(
    (product: ProductInterface, quantity: number) => {
      setListItem((prev) => {
        const existingItemIndex = prev.findIndex(
          (item) => item.id === product.id
        )
        if (existingItemIndex >= 0) {
          if (quantity === 0) {
            return prev.filter((item) => item.id !== product.id)
          }
          const newItems = [...prev]
          newItems[existingItemIndex].quantity = quantity
          return newItems
        } else if (quantity > 0) {
          return [...prev, { ...product, quantity }]
        }
        return prev
      })
    },
    []
  )

  return (
    <>
      <div className="flex flex-col items-center rounded-md bg-white">
        <div className="flex w-full p-4">
          <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Đơn hàng định kỳ
          </h2>
        </div>

        <hr className="h-[1px] w-full bg-[#E5E5E5]" />

        <div className="flex w-full flex-col gap-6 p-4">
          <button
            onClick={handleOpenCreateModal}
            className="flex h-10 w-full items-center justify-center gap-2 self-end rounded-lg bg-[#EB5E25] px-4 py-2 font-nunito text-xs font-medium text-white transition-opacity hover:opacity-90 md:w-fit md:text-sm"
          >
            <Plus size={16} />
            Thêm đơn hàng mới
          </button>
        </div>
        {loading ? null : listOrders.length > 0 ? null : (
          <div className="flex min-h-[500px] w-full flex-col items-center justify-center gap-4 p-4">
            <Image
              src={appImages.myOrderEmpty}
              alt="No orders"
              className="h-[120px] w-[120px] object-contain"
              width={120}
              height={120}
            />
            <div className="flex flex-col items-center justify-center text-center">
              <p className="font-nunito text-base font-normal leading-6 text-[#0A0A0A]">
                Chưa có đơn hàng định kỳ
              </p>
            </div>
          </div>
        )}
      </div>

      {isOpenCreateModal && (
        <CreateRecurringOrderModal
          isOpen={isOpenCreateModal}
          productList={productList}
          selectedListItem={listItem}
          loadingProducts={loadingProducts}
          totalPrice={totalPrice}
          onClose={() => setIsOpenCreateModal(false)}
          onLoadMoreProducts={handleLoadMore}
          hasMore={hasMore}
          onChangeQuantity={handleQuantityChange}
        />
      )}
    </>
  )
}

export default RecurringOrders
