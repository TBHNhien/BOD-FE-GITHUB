'use client'

import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import { showCustomToast } from '@/components/toast/CustomToast'
import { Button } from '@/components/ui/button'
import { appImages } from '@/constants/appInfo'
import { CartProduct } from '@/interface/cart'
import { ProductInterface } from '@/interface/product'
import { PromotionDetail } from '@/interface/promotion'
import { animateFlyToCart, formatDate, formatPrice } from '@/lib/helper'
import {
  addOrUpdateCartAsync,
  cartByBuyNowAsync,
  updateCartItemQuantityAsync,
  updateGiftSelectionAsync,
} from '@/redux/store/slices/cart/cart.action'
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer'
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed'
import { AppDispatch, RootState } from '@/redux/store/store'
import { motion } from 'framer-motion'
import { Calendar, Tags } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { usePromotionGiftSelection } from '../hook/usePromotionGiftSelection'
import ProductGiftList from './ProductGiftList'
import ProductPromotionSlider from './ProductPromotionSlider'
import PromotionDescription from './PromotionDescription'

interface Props {
  data: PromotionDetail
  productList?: ProductInterface[]
}

const normalizeSelectedGiftIds = (ids: number[] = []) => {
  return [...new Set(ids.map(Number).filter(Boolean))].sort((a, b) => a - b)
}

const getSelectedGiftIdsFromBasket = (basketData: any, productId: number) => {
  const selectedGiftIds = (basketData?.voucher?.gifts || [])
    .filter((gift: any) => Number(gift.triggerProductId) === Number(productId) && gift.selected === true)
    .map((gift: any) => Number(gift.giftId || gift.id))

  const selectedBonusIds = (basketData?.voucher?.bonusItems || [])
    .filter((gift: any) => Number(gift.triggerProductId) === Number(productId) && gift.selected === true)
    .map((gift: any) => Number(gift.id || gift.productId))

  return normalizeSelectedGiftIds([...selectedGiftIds, ...selectedBonusIds])
}

export default function ProductDetail(props: Props) {
  const { data, productList = [] } = props;
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const isPhoneConfirmed = usePhoneConfirmed()

  const imageRef = useRef<HTMLImageElement | null>(null)
  const giftLoadingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const previousHasGiftsRef = useRef(Boolean(productList[0]?.giftProducts?.length))
  const { loading: isAddToCart, data: cartData } = useSelector((state: RootState) => state.cart)

  const [quantity, setQuantity] = useState(1)
  const [isBuyNow, setIsBuyNow] = useState(false)
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined)
  const [isGiftStateLoading, setIsGiftStateLoading] = useState(false)
  const [shouldAnimateGiftReveal, setShouldAnimateGiftReveal] = useState(false)

  const cartProducts = cartData?.products || []
  const firstCartMatchedProduct = useMemo(() => {
    return productList.find((product) =>
      cartProducts.some((cartProduct) => cartProduct.id === product.id)
    )
  }, [cartProducts, productList])

  useEffect(() => {
    if (!productList.length) {
      setSelectedId(undefined)
      return
    }

    setSelectedId((prev) => {
      if (prev && productList.some((product) => product.id === prev)) {
        return prev
      }

      return firstCartMatchedProduct?.id || productList[0]?.id
    })
  }, [firstCartMatchedProduct?.id, productList])

  const selectedProduct = useMemo(() => {
    return productList.find((product) => product.id === selectedId) || productList[0]
  }, [productList, selectedId])

  const cartProduct = useMemo<CartProduct | undefined>(() => {
    if (!selectedProduct) {
      return undefined
    }

    return cartProducts.find((product) => product.id === selectedProduct.id)
  }, [cartProducts, selectedProduct])

  const {
    gifts,
    isRadio,
    selectedGiftIds,
    toggleGift,
  } = usePromotionGiftSelection(selectedProduct, cartProduct)

  const price = cartProduct?.promotion?.discountedPrice || selectedProduct?.promotion?.discountedPrice || cartProduct?.price || selectedProduct?.sellingPrice || 0
  const isOutOfStock = !selectedProduct || selectedProduct.stockQuantity <= 0
  const activePromotion = cartProduct?.promotion || selectedProduct?.promotion
  const hasDiscount = !!(activePromotion?.isEnabled && activePromotion.discountPercent > 0)
  const hasGifts = gifts.length > 0
  const isProductInCart = !!cartProduct
  const promotionImageSrc = data.images?.destopUrl?.[0] || appImages.egg1.src

  useEffect(() => {
    const nextHasGifts = Boolean(selectedProduct?.giftProducts?.length)
    const prevHasGifts = previousHasGiftsRef.current

    if (giftLoadingTimeoutRef.current) {
      clearTimeout(giftLoadingTimeoutRef.current)
      giftLoadingTimeoutRef.current = null
    }

    setShouldAnimateGiftReveal(nextHasGifts && !prevHasGifts)

    if (prevHasGifts && nextHasGifts) {
      setIsGiftStateLoading(true)
      giftLoadingTimeoutRef.current = setTimeout(() => {
        setIsGiftStateLoading(false)
        giftLoadingTimeoutRef.current = null
      }, 220)
    } else {
      setIsGiftStateLoading(false)
    }

    previousHasGiftsRef.current = nextHasGifts

    return () => {
      if (giftLoadingTimeoutRef.current) {
        clearTimeout(giftLoadingTimeoutRef.current)
        giftLoadingTimeoutRef.current = null
      }
    }
  }, [selectedProduct?.id, selectedProduct?.giftProducts])

  useEffect(() => {
    if (!selectedProduct) {
      setQuantity(1)
      return
    }

    const nextQuantity = cartProduct?.quantity || 1
    const maxAllowedQuantity = Math.min(Math.max(selectedProduct.stockQuantity || 1, 1), 99)
    setQuantity(Math.min(nextQuantity, maxAllowedQuantity))
  }, [cartProduct?.quantity, selectedProduct])

  const syncGiftSelectionIfNeeded = useCallback(async (basketData: any) => {
    if (!selectedProduct?.giftProducts?.length) {
      return
    }

    const currentSelectedGiftIds = normalizeSelectedGiftIds(selectedGiftIds)
    const basketSelectedGiftIds = getSelectedGiftIdsFromBasket(basketData, selectedProduct.id)

    const isSameSelection =
      currentSelectedGiftIds.length === basketSelectedGiftIds.length &&
      currentSelectedGiftIds.every((giftId, index) => giftId === basketSelectedGiftIds[index])

    if (isSameSelection) {
      return
    }

    await dispatch(
      updateGiftSelectionAsync({
        productId: selectedProduct.id,
        selectedGiftIds: currentSelectedGiftIds,
      })
    ).unwrap()
  }, [dispatch, selectedGiftIds, selectedProduct])

  const handleAddToCart = useCallback(async () => {
    if (!selectedProduct || selectedProduct.stockQuantity <= 0) return
    try {
      const action = isProductInCart
        ? updateCartItemQuantityAsync({
            productId: selectedProduct.id,
            quantity,
            addedFromPromotionPageId: data.id || null,
          })
        : addOrUpdateCartAsync({
            productId: selectedProduct.id,
            quantity,
            addedFromPromotionPageId: data.id || null,
          })

      const basketData = await dispatch(action).unwrap()
      await syncGiftSelectionIfNeeded(basketData)
      showCustomToast({
        message: isProductInCart ? 'Cập nhật giỏ hàng thành công' : 'Thêm giỏ hàng thành công',
        type: 'success',
      })
      const cartRef = (window as any).__cartRef

      if (imageRef.current && cartRef?.current) {
        animateFlyToCart(imageRef.current, cartRef.current)
      }
    } catch (error: any) {
      showCustomToast({
        message: error || (isProductInCart ? 'Cập nhật giỏ hàng thất bại' : 'Thêm giỏ hàng thất bại'),
        type: 'error',
      })
    }
  }, [dispatch, selectedProduct, quantity, data.id, syncGiftSelectionIfNeeded, isProductInCart])

  const handleBuyNow = useCallback(async () => {
    if (!selectedProduct || selectedProduct.stockQuantity <= 0) return

    if (!isPhoneConfirmed) {
      dispatch(openVerifyPhone())
      return
    }

    try {
      setIsBuyNow(true)

      const basketData = await dispatch(
        cartByBuyNowAsync({
          productId: selectedProduct.id,
          quantity,
          data: selectedProduct,
          addedFromPromotionPageId: data.id || null,
        })
      ).unwrap()

      await syncGiftSelectionIfNeeded(basketData)

      router.push('/checkout?type=buy_now')
    } catch (error: any) {
      showCustomToast({
        message: error || 'Mua ngay thất bại',
        type: 'error',
      })
    } finally {
      setIsBuyNow(false)
    }
  }, [dispatch, router, selectedProduct, quantity, data.id, syncGiftSelectionIfNeeded, isPhoneConfirmed])

  const notes = data?.specifications?.reduce((acc: string[], spec: any) => {
    spec.operations?.forEach((op: any) => {
      if (op.note) {
        acc.push(op.note);
      }
    });
    return acc;
  }, []) || [];

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[8px] bg-white p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:p-6">
        <div className="flex flex-col gap-4 md:gap-8 lg:flex-row">
          <img
            ref={imageRef}
            src={promotionImageSrc}
            alt={data.name || 'promotion'}
            className="w-full rounded-[8px] object-cover lg:h-[500px] lg:w-[500px]"
          />

          <div className="flex min-w-0 flex-1 flex-col gap-4 rounded-lg">
            <h3
              className="line-clamp-2 text-lg font-bold leading-7 text-[#030712]"
              title={data.name}
            >
              {data.name}
            </h3>

            <div className="flex h-7 w-fit items-center gap-1 rounded-sm bg-[#EEFCF3] px-[10px] text-[#028037]">
              <Calendar width={12} height={12} />
              <span className="text-sm font-medium leading-7">
                {formatDate(data.from)} - {formatDate(data.to)}
              </span>
            </div>

            {notes && notes.length > 0 && (
              <div className="relative mt-3 rounded-lg border border-dashed border-[#0A0A0A] px-4 py-6">
                <div className="absolute left-[12px] top-[-12px] flex items-center gap-1 bg-white px-2">
                  <Tags className="h-6 w-6 text-[#EB5E25]" />
                  <h4 className="text-base font-bold uppercase text-[#EA580C]">
                    Ưu đãi hấp dẫn
                  </h4>
                </div>

                <ul className="list-disc space-y-2 pl-6 text-sm leading-5 text-[#404040]">
                  {notes?.map((note: string, index: number) => (
                    <li key={index}>{note}</li>
                  ))}
                </ul>
              </div>
            )}

            <ProductPromotionSlider
              products={productList}
              selectedId={selectedProduct?.id}
              onSelect={setSelectedId}
            />

            {hasGifts ? (
              shouldAnimateGiftReveal ? (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ProductGiftList
                    gifts={gifts}
                    isRadio={isRadio}
                    selectedGiftIds={selectedGiftIds}
                    onToggleGift={toggleGift}
                    isLoading={isGiftStateLoading}
                    disabled={isOutOfStock}
                  />
                </motion.div>
              ) : (
                <ProductGiftList
                  gifts={gifts}
                  isRadio={isRadio}
                  selectedGiftIds={selectedGiftIds}
                  onToggleGift={toggleGift}
                  isLoading={isGiftStateLoading}
                  disabled={isOutOfStock}
                />
              )
            ) : null}

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <p className="text-lg font-bold leading-7 text-[#EB5E25]">
                  {formatPrice(price)}
                </p>

                {hasDiscount && (
                  <>
                    <p className="text-xs text-[#737373] line-through">
                      {formatPrice(cartProduct?.price || selectedProduct.sellingPrice)}
                    </p>

                    <span className="flex h-7 items-center justify-center rounded-[8px] bg-[#FEE2E2] px-[10px] text-sm font-medium text-[#DC2626]">
                      -{Math.floor(activePromotion?.discountPercent || 0)}%
                    </span>
                  </>
                )}
              </div>

              <div className="w-full space-y-4">
                <div className={`${isOutOfStock ? 'pointer-events-none opacity-50' : ''} h-[40px] w-[120px] transition-opacity duration-200`}>
                  <QuantitySelector
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={setQuantity}
                    disabled={isOutOfStock}
                  />
                </div>

                <div className="flex w-full items-center justify-between rounded-[8px] bg-[#F0FDF4] p-3 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),_0_1px_3px_0_rgba(0,0,0,0.1)]">
                  <p className="text-sm font-normal text-[#737373]">
                    Tạm tính
                  </p>
                  <span className="text-sm font-bold text-[#0A0A0A]">
                    {formatPrice(price * quantity)}
                  </span>
                </div>

                {isOutOfStock ? (
                  <div className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#E5E7EB] px-4 py-2">
                    <span className="text-sm font-medium text-[#737373]">
                      Hết hàng
                    </span>
                  </div>
                ) : (
                  <div className="flex w-full flex-col-reverse gap-4 md:w-auto md:flex-row">
                    <Button
                      loading={isAddToCart}
                      disabled={isAddToCart}
                      className="flex min-h-[40px] w-full flex-[1_1_0%] items-center justify-center rounded-[8px] border border-[#EB5E25] bg-transparent text-sm font-medium text-[#EB5E25] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-transparent hover:opacity-85 md:min-w-0"
                      onClick={handleAddToCart}
                    >
                      {isProductInCart ? 'Cập nhật giỏ hàng' : 'Thêm vào giỏ hàng'}
                    </Button>

                    <Button
                      loading={isBuyNow}
                      disabled={isBuyNow}
                      className="flex min-h-[40px] w-full flex-[1_1_0%] items-center justify-center rounded-[8px] border border-[#EB5E25] bg-[#EB5E25] text-sm font-medium text-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-[#EB5E25] hover:opacity-90 md:min-w-0"
                      onClick={handleBuyNow}
                    >
                      Mua ngay
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <PromotionDescription content={data.description} />
    </div>
  )
}
