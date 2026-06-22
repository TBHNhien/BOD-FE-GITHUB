'use client'
import { appImages } from '@/constants/appInfo'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/free-mode'
import { FreeMode } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { ProductWithPromotion } from '../type'
import { useIsMobile } from '@/hook/useIsMobile'

interface Props {
    products: ProductWithPromotion[]
    selectedId?: number
    onSelect: (id: number) => void
}

export default function ProductPromotionSlider(props: Props) {
    const {
        products,
        selectedId,
        onSelect
    } = props;
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)
    const isMobile = useIsMobile();
    const showNavigation = products.length >= 3 && !isMobile

    useEffect(() => {
        if (!swiperInstance || selectedId == null) 
            return

        const selectedIndex = products.findIndex((product) => product.id === selectedId)
        if (selectedIndex < 0) 
            return

        const selectedSlide = swiperInstance.slides?.[selectedIndex] as HTMLElement | undefined
        const swiperContainer = swiperInstance.el as HTMLElement | undefined

        if (!selectedSlide || !swiperContainer) 
            return

        const slideRect = selectedSlide.getBoundingClientRect()
        const containerRect = swiperContainer.getBoundingClientRect()
        const horizontalPadding = 12

        const isClippedLeft = slideRect.left < containerRect.left + horizontalPadding
        const isClippedRight = slideRect.right > containerRect.right - horizontalPadding

        if (isClippedLeft || isClippedRight) {
            swiperInstance.slideTo(selectedIndex, 320)
        }
    }, [products, selectedId, swiperInstance])

    return (
        <div className="flex flex-col gap-2">
            <h4 className="text-sm font-bold leading-5">
                Chọn sản phẩm áp dụng ưu đãi
            </h4>

            <div className="group relative w-full min-w-0">
                {showNavigation && (
                    <>
                        <button
                            onClick={() => swiperInstance?.slidePrev()}
                            className="absolute -left-5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white opacity-0 shadow-md transition-all duration-300 hover:scale-105 hover:bg-[#E5E5E5]/80 group-hover:opacity-100"
                        >
                            <ArrowLeft className="h-4 w-4 text-[#0A0A0A]" />
                        </button>

                        <button
                            onClick={() => swiperInstance?.slideNext()}
                            className="absolute -right-5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white opacity-0 shadow-md transition-all duration-300 hover:scale-105 hover:bg-[#E5E5E5]/80 group-hover:opacity-100"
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
                    {products.map((product) => {
                        const isSelected = selectedId === product.id

                        return (
                            <SwiperSlide key={product.id} className="!w-auto">
                                <div
                                    onClick={() => onSelect(product.id)}
                                    className={`relative flex w-[240px] cursor-pointer select-none flex-col overflow-hidden rounded-[12px] border transition-all duration-300 ${
                                        isSelected ? 'border-[#EB5E25] shadow-sm' : 'border-[#E5E5E5]'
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

                                    <div className="flex min-h-[64px] items-center gap-3 px-3 pb-2 pt-3">
                                        <div className="shrink-0 overflow-hidden rounded-lg border border-[#E5E5E5]">
                                            <Image
                                                src={product.image?.desktopUrl || product.defaultImageUrl || appImages.egg1}
                                                alt={product.name || 'product'}
                                                width={32}
                                                height={32}
                                                className="h-[32px] w-[32px] object-cover"
                                            />
                                        </div>

                                        <p
                                            className={`line-clamp-2 text-sm font-medium ${isSelected ? 'text-[#0A0A0A]' : 'text-[#404040]'}`}
                                            title={product.name}
                                        >
                                            {product.name}
                                        </p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </div>
    )
}
