'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import { appImages } from '@/constants/appInfo'
import { PromotionDetail, PromotionProduct } from '@/interface/promotion'
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Tags, Gift, Check } from 'lucide-react'
import { animateFlyToCart, formatDate, formatPrice } from '@/lib/helper'
import { Button } from '@/components/ui/button'
import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import PromotionDescription from './PromotionDescription'
import { useDispatch, useSelector } from 'react-redux'
import { addOrUpdateCartAsync, cartByBuyNowAsync, updateGiftSelectionAsync } from '@/redux/store/slices/cart/cart.action'
import { AppDispatch, RootState } from '@/redux/store/store'
import { showCustomToast } from '@/components/toast/CustomToast'
import { useRouter } from 'next/navigation'
import { ProductInterface } from '@/interface/product'

interface Props {
  data: PromotionDetail
  productList?: ProductInterface[]
}

const ProductDetail = (props: Props) => {
  const { data, productList } = props
  console.log("===>data", data);
  console.log("===>productList", productList);

  const dispatch = useDispatch<AppDispatch>();
  const { loading: isAddToCart } = useSelector((state: RootState) => state.cart);
  const router = useRouter();
  const [isBuyNow, setIsBuyNow] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);


  const notes = data?.specifications?.reduce((acc: string[], spec: any) => {
    spec.operations?.forEach((op: any) => {
      if (op.note) {
        acc.push(op.note);
      }
    });
    return acc;
  }, []) || [];

  const [selectedId, setSelectedId] = useState<number>(productList?.[0]?.id || 1)
  const selectedProduct =
    productList.find((p) => p.id === selectedId) || productList[0]
  
  const isRadio = selectedProduct?.selectAll === false
    
  
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)
  const [quantity, setQuantity] = useState(1)

  const [selectedGiftNames, setSelectedGiftNames] = useState<string[]>([])

  useEffect(() => {
    if (!selectedProduct?.giftProducts || selectedProduct.giftProducts.length === 0) {
      setSelectedGiftNames([])
      return
    }

    const selectAll = selectedProduct.selectAll !== false

    if (selectAll) {
      setSelectedGiftNames(selectedProduct.giftProducts.map((g: any) => g.name))
    } else {
      setSelectedGiftNames([selectedProduct.giftProducts[0].name])
    }
  }, [selectedId, selectedProduct])

  const handleToggleGift = (giftName: string) => {
    const selectAll = selectedProduct?.selectAll !== false

    if (selectAll) {
      if (selectedGiftNames.includes(giftName)) {
        setSelectedGiftNames(selectedGiftNames.filter((name) => name !== giftName))
      } else {
        setSelectedGiftNames([...selectedGiftNames, giftName])
      }
    } else {
      setSelectedGiftNames([giftName])
    }
  }

  const handleAddToCart = useCallback(async () => {
    if (!selectedProduct) return;
    
    const isOutOfStock = selectedProduct.stockQuantity <= 0;
    if (isOutOfStock) return;
    const cartRef = (window as any).__cartRef;

    try {
      await dispatch(addOrUpdateCartAsync({ 
        productId: selectedProduct.id, 
        quantity,
        addedFromPromotionPageId: data?.id || null
      })).unwrap();

      if (selectedProduct?.giftProducts && selectedProduct.giftProducts.length > 0) {
        const selectedGiftIds = selectedProduct.giftProducts
          .filter((gift: any) => selectedGiftNames.includes(gift.name))
          .map((gift: any) => gift.giftId || gift.productId || gift.id)
          .filter(Boolean);

        await dispatch(updateGiftSelectionAsync({
          productId: selectedProduct.id,
          selectedGiftIds
        })).unwrap();
      }

      showCustomToast({ message: 'Thêm giỏ hàng thành công', type: 'success' });
      if (imgRef.current && cartRef?.current) {
        animateFlyToCart(imgRef.current, cartRef.current);
      }
    } catch (error: any) {
      showCustomToast({
        message: error || 'Thêm giỏ hàng thất bại',
        type: 'error',
      });
    }
  }, [dispatch, selectedProduct, quantity, data, selectedGiftNames]);

  const handleBuyNow = useCallback(async () => {
    if (!selectedProduct) return;

    const isOutOfStock = selectedProduct.stockQuantity <= 0;
    if (isOutOfStock) return;

    try {
      setIsBuyNow(true);
      await dispatch(cartByBuyNowAsync({ 
        productId: selectedProduct.id, 
        quantity, 
        data: selectedProduct,
        addedFromPromotionPageId: data?.id || null
      })).unwrap();

      if (selectedProduct?.giftProducts && selectedProduct.giftProducts.length > 0) {
        const selectedGiftIds = selectedProduct.giftProducts
          .filter((gift: any) => selectedGiftNames.includes(gift.name))
          .map((gift: any) => gift.giftId || gift.productId || gift.id)
          .filter(Boolean);

        await dispatch(updateGiftSelectionAsync({
          productId: selectedProduct.id,
          selectedGiftIds
        })).unwrap();
      }

      router.push("/checkout?type=buy_now");
    } catch (error: any) {
      showCustomToast({
        message: error || "Mua ngay thất bại",
        type: "error",
      });
    } finally {
      setIsBuyNow(false);
    }
  }, [dispatch, router, selectedProduct, quantity, data, selectedGiftNames]);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[8px] bg-[#FFFFFF] p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:p-6">
        <div className="flex flex-col md:gap-8 gap-4 lg:flex-row">
          <img
              ref={imgRef}
              src={data.images.destopUrl[0]}
              alt="img-product"
            className="w-full rounded-[8px] object-cover lg:h-[500px] lg:w-[500px]"
          />
          <div className="flex min-w-0 flex-1 flex-col rounded-lg gap-4">
            <h3 className="text-lg font-bold leading-7 text-[#030712] line-clamp-2" title={data.name}>
              {data.name}
            </h3>

            <div className="flex h-7 w-fit items-center gap-1 rounded-sm bg-[#EEFCF3] px-[10px] text-[#028037]">
              <Calendar width={12} height={12} />
              <span className="text-sm font-medium leading-7">
                {formatDate(data.from)} - {formatDate(data.to)}
              </span>
            </div>
            {/* {
              notes && notes.length > 0 && (
                <div className="relative mt-3 rounded-lg border border-dashed border-[#0A0A0A] px-4 py-6">
                  <div className="absolute left-[12px] top-[-12px] flex items-center gap-1 bg-white">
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
              )
            } */}

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold leading-5">
                  Chọn sản phẩm áp dụng ưu đãi
                </h4>
              </div>
              <div className="relative w-full min-w-0 group">
                {productList && productList.length > 3 && (
                  <>
                    <button
                      onClick={() => swiperInstance?.slidePrev()}
                      className="absolute -left-5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-white shadow-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-[#E5E5E5]/80 hover:scale-105 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4 text-[#0A0A0A]" />
                    </button>
                    <button
                      onClick={() => swiperInstance?.slideNext()}
                      className="absolute -right-5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-white shadow-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-[#E5E5E5]/80 hover:scale-105 cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4 text-[#0A0A0A]" />
                    </button>
                  </>
                )}

                <Swiper
                  onSwiper={setSwiperInstance}
                  modules={[FreeMode]}
                  slidesPerView="auto"
                  spaceBetween={16}
                  freeMode
                  grabCursor
                  allowTouchMove
                  touchStartPreventDefault={false}
                  className="w-full"
                >
                  {productList?.map((product) => {
                    const isSelected = selectedId === product.id
                    return (
                      <SwiperSlide key={product.id} className="!w-auto">
                        <div
                          onClick={() => setSelectedId(product.id)}
                          className={`relative flex w-[240px] select-none cursor-pointer flex-col overflow-hidden rounded-[12px] border transition-all duration-300 ${
                            isSelected
                              ? 'border-[#EB5E25] shadow-sm'
                              : 'border-[#E5E5E5]'
                          }`}
                        >
                      {isSelected && (
                        <>
                          <span className="absolute left-0 top-0 h-0 w-0 border-r-[25px] border-t-[23px] border-r-transparent border-t-[#EB5E25]" />
                          <span className="absolute left-[4px] top-[4px] z-10">
                            <Image
                              src={appImages.iconCheck}
                              alt="icon-check"
                              width={9}
                              height={6}
                            />
                          </span>
                        </>
                      )}

                      <div className="flex items-center gap-3 px-3 pb-2 pt-3 min-h-[64px]">
                        <div className="shrink-0 overflow-hidden rounded-lg border border-[#E5E5E5]">
                         
                          <Image
                            src={product.image?.desktopUrl}
                            alt={product.name || "product"}
                            width={32}
                            height={32}
                            className="object-cover h-[32px] w-[32px]"
                          />
                          
                        </div>
                        <p
                          className={`text-sm font-medium line-clamp-2 ${isSelected ? 'text-[#0A0A0A]' : 'text-[#404040]'}`}
                          title={product.name}
                        >
                          {product.name}
                        </p>
                      </div>

                      {/* <Link href={`/product/${product.slug}`} className="h-[36px] mt-auto flex items-center justify-center gap-1 border-t border-[#FFF8F5] bg-[#FFF8F5] px-3 py-2 text-[#EB5E25]">
                        <span className="text-sm font-medium leading-5">
                          Xem chi tiết sản phẩm
                        </span>
                        <ChevronRight width={16} height={16} />
                      </Link> */}
                    </div>
                  </SwiperSlide>
                )
              })}
              </Swiper>
            </div>
            </div>

            {selectedProduct?.giftProducts && selectedProduct.giftProducts.length > 0 && (
              <div className="flex flex-col gap-2 rounded-xl border border-[#EB5E25]/10 bg-[#FFFDFC] p-3">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#EA580C]">
                  <Gift className="h-4 w-4" />
                  <span>Quà tặng kèm theo</span>
                </div>
                <div className="flex flex-col gap-2 mt-1">
                  {selectedProduct.giftProducts.map((gift: any, index: number) => {
                    const isSelected = selectedGiftNames.includes(gift.name)
                    return (
                      <div
                        key={index}
                        onClick={() => handleToggleGift(gift.name)}
                        className={`flex items-center gap-3 rounded-lg bg-white p-3 border transition-all duration-300 cursor-pointer select-none ${
                          isSelected ? 'border-[#EB5E25] shadow-sm' : 'border-[#F5F5F5]'
                        }`}
                      >
                        <input
                          type={isRadio ? 'radio' : 'checkbox'}
                          checked={isSelected}
                          readOnly
                          className="h-4 w-4 shrink-0 accent-[#EB5E25] cursor-pointer pointer-events-none"
                        />

                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-[#E5E5E5] bg-white relative">
                          <Image
                            src={gift.image?.desktopUrl}
                            alt={gift.name}
                            width={40}
                            height={40}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="flex flex-1 flex-col min-w-0">
                          <span className="text-[10px] font-semibold text-[#EA580C] bg-[#FFF0E9] px-1.5 py-0.5 rounded-lg w-fit uppercase">
                            Quà tặng
                          </span>
                          <p className="text-xs font-medium text-[#404040] line-clamp-1 mt-0.5" title={gift.name}>
                            {gift.name}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#EA580C] shrink-0">
                          x{gift.quantity || 1}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <p className="text-lg font-bold leading-7 text-[#EB5E25]">
                  {formatPrice(selectedProduct?.promotion ? selectedProduct.promotion.discountedPrice : selectedProduct?.sellingPrice)}
                </p>
                {selectedProduct?.promotion && selectedProduct.promotion.isEnabled && selectedProduct.promotion.discountPercent > 0 && (
                  <>
                    <p className="text-xs text-[#737373] line-through">
                      {formatPrice(selectedProduct.sellingPrice)}
                    </p>
                    <span className="h-7 flex items-center justify-center rounded-[8px] bg-[#FEE2E2] px-[10px] text-sm font-medium text-[#DC2626]">
                      -{Math.floor(selectedProduct.promotion.discountPercent)}%
                    </span>
                  </>
                )}
              </div>

              <div className="w-full space-y-4">
                {selectedProduct?.stockQuantity <= 0 ? (
                  <div className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#E5E7EB] px-4 py-2">
                    <span className="text-sm font-medium text-[#737373]">Hết hàng</span>
                  </div>
                ) : (
                  <>
                    <div className="h-[40px] w-[120px]">
                      <QuantitySelector
                        min={1}
                        max={99}
                        value={quantity}
                        onChange={setQuantity}
                        disabled={false}
                      />
                    </div>

                    <div className="flex w-full items-center justify-between rounded-[8px] bg-[#F0FDF4] p-3 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),_0_1px_3px_0_rgba(0,0,0,0.1)]">
                      <p className="text-sm font-normal text-[#737373]">Tạm tính</p>
                      <span className="text-sm font-bold text-[#0A0A0A]">
                        {formatPrice((selectedProduct?.promotion ? selectedProduct.promotion.discountedPrice : selectedProduct?.sellingPrice) * quantity)}
                      </span>
                    </div>

                    <div className="flex w-full flex-col-reverse gap-4 md:w-auto md:flex-row md:gap-4">
                      <Button
                        loading={isAddToCart}
                        disabled={isAddToCart}
                        className="flex min-h-[40px] w-full flex-[1_1_0%] items-center justify-center rounded-[8px] border border-[#EB5E25] bg-transparent text-sm font-medium text-[#EB5E25] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-transparent hover:opacity-85 md:min-w-0 cursor-pointer"
                        onClick={handleAddToCart}
                      >
                        Thêm vào giỏ hàng
                      </Button>

                      <Button
                        loading={isBuyNow}
                        disabled={isBuyNow}
                        className="flex min-h-[40px] w-full flex-[1_1_0%] items-center justify-center rounded-[8px] border border-[#EB5E25] bg-[#EB5E25] text-sm font-medium text-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-[#EB5E25] hover:opacity-90 md:min-w-0 cursor-pointer"
                        onClick={handleBuyNow}
                      >
                        Mua ngay
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {
        data?.description && (
          <div className="rounded-[8px] bg-[#FFFFFF] p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:p-6">
            <div className="flex flex-col gap-2">
              <h3 className="md:text-lg text-base font-bold md:leading-7 leading-6">
                Chi tiết chương trình khuyến mãi
              </h3>

              <div 
                className="text-sm leading-5 html-content"
                dangerouslySetInnerHTML={{ __html: data.description }}
              />
            </div>
          </div>
        )
      }
    </div>
  )
}

export default ProductDetail
