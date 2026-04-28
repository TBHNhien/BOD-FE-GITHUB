'use client'

import { getListCoupon } from '@/actions/promotion'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import { RootState } from '@/redux/store/store'
import VoucherCard from '@/views/Account/components/Voucher/components/VoucherCard'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useSelector } from 'react-redux'
import { useEffect, useMemo, useState } from 'react'
import { formatPriceShort } from '@/lib/helper'
import { Loader } from '../loading/loading'
import { useSearchParams } from 'next/navigation'
import { OrderType } from '@/constants/order'
import { VOUCHER_STATUS } from '@/views/Account/components/Voucher/types'

interface Props {
  isOpen: boolean
  onClose: () => void
  onClickCoupon: (val: string) => void
  onOpenCondition: (coupon: Coupon) => void
  appliedCouponCode?: string | null
}

type TabType = 'voucher' | 'point'

export default function VoucherModal(props: Props) {
    const searchParams = useSearchParams();
    const isBuyNow = searchParams.get('type') === OrderType;
    const { isOpen, onClose, onClickCoupon, onOpenCondition, appliedCouponCode } = props
    const { data, cartBuyNow  } = useSelector((state: RootState) => state.cart);
    const cartFinalPrice = useSelector((state: RootState) => state.cart.finalPrice);
    const basketId: string =  useSelector((state: RootState) => state.cart.basketId);

    const { finalPrice, appliedVoucherDiscount } = useMemo(() => {
        if (isBuyNow) {
            return {
                finalPrice: cartBuyNow?.finalPrice ?? 0,
                appliedVoucherDiscount: Number(cartBuyNow?.voucher?.discount ?? 0),
            };
        }

        return {
            finalPrice: cartFinalPrice, 
            appliedVoucherDiscount: Number(data?.voucher?.discount ?? 0),
        };
    }, [isBuyNow, cartFinalPrice, data?.voucher?.discount, cartBuyNow?.finalPrice, cartBuyNow?.voucher?.discount]);
    
    const [activeTab, setActiveTab] = useState<TabType>('voucher')
    const [selectedCode, setSelectedCode] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [couponList, setCouponList] = useState<Coupon[]>([])
    const [pagination] = useState({
        page: 1,
        size: 10,
    })


    const orderAmountBeforeVoucher = useMemo(() => {
      return finalPrice + appliedVoucherDiscount
    }, [finalPrice, appliedVoucherDiscount])

    const tabs: { key: TabType; label: string }[] = [
        { key: 'voucher', label: 'Mã giảm giá' },
        { key: 'point', label: 'Đổi điểm' },
    ]

    const fetchListCoupon = async () => {
        setLoading(true)
        try {
            const res = await getListCoupon(pagination.page, pagination.size, 'Discount', VOUCHER_STATUS.ACTIVE, basketId)
            setCouponList(res?.data?.items || [])
        } catch (error) {
            console.log(error)
            setCouponList([])
        } finally {
            setLoading(false)
        }
    }

    const getCouponLabel = (coupon: Coupon) => {
        if (coupon.type === 'DirectDiscount') {
            return `Giảm ${formatPriceShort(coupon.discountAmount)}`
        }

        if (coupon.type === 'RewardPointExchange') {
            return `${coupon.pointRequired} điểm`
        }

        return ''
    }

    const voucherList = useMemo(() => couponList.filter((coupon) => coupon.type === 'DirectDiscount'),[couponList])

    const pointList = useMemo(() => couponList.filter((coupon) => coupon.type === 'RewardPointExchange'),[couponList])

    const displayList = activeTab === 'voucher' ? voucherList : pointList

    const sortedDisplayList = useMemo(() => {
        const activeNormalized = (appliedCouponCode ?? '').trim().toLowerCase()

        const isAppliedActive = (coupon: Coupon) =>
            activeNormalized !== '' && coupon.code.trim().toLowerCase() === activeNormalized

        const isUsable = (coupon: Coupon) =>
            orderAmountBeforeVoucher >= (coupon.minimumOrderAmount || 0)

        const sortRank = (coupon: Coupon) => {
            if (isAppliedActive(coupon)) return 0
            if (isUsable(coupon)) return 1
            return 2
        }

        return [...displayList].sort((a, b) => {
            const diff = sortRank(a) - sortRank(b)
            if (diff !== 0) return diff
            return a.couponId - b.couponId
        })
    }, [displayList, orderAmountBeforeVoucher, appliedCouponCode])

    useEffect(() => {
        if (!isOpen) return
        setSelectedCode(appliedCouponCode || null)
        fetchListCoupon()
    }, [isOpen, appliedCouponCode])

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            className="fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                        />

                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="relative flex h-[90vh] w-full max-w-[527px] flex-col overflow-hidden rounded-[8px] bg-white"
                                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                                transition={{ duration: 0.25, ease: 'easeOut' }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center text-gray-600"
                                    onClick={onClose}
                                >
                                    ✕
                                </button>

                                <div className="shrink-0 px-6 pt-4 pb-0">
                                    <h3 className="text-lg font-bold text-[#0A0A0A]">
                                        Chọn mã giảm giá
                                    </h3>
                                </div>

                                <div className="mt-2 shrink-0 border-b border-[#E5E5E5]">
                                    <div className="relative grid h-[36px] grid-cols-2">
                                        {tabs.map((tab) => {
                                            const isActive = activeTab === tab.key

                                            return (
                                                <button
                                                    key={tab.key}
                                                    type="button"
                                                    onClick={() => setActiveTab(tab.key)}
                                                    className="relative flex h-full items-center justify-center"
                                                >
                                                    <motion.span
                                                        animate={{
                                                            color: isActive ? '#EB5E25' : '#737373',
                                                        }}
                                                        transition={{ duration: 0.2 }}
                                                        className="text-sm font-bold leading-none"
                                                    >
                                                        {tab.label}
                                                    </motion.span>

                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="voucher-tab-indicator"
                                                            className="absolute bottom-0 left-0 h-[2px] w-full bg-[#EB5E25]"
                                                            transition={{
                                                                type: 'spring',
                                                                stiffness: 420,
                                                                damping: 35,
                                                            }}
                                                        />
                                                    )}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>

                                <div className="flex min-h-0 flex-1 flex-col md:p-6 p-4">
                                    {loading ? (
                                        <div className="flex flex-1 items-center justify-center">
                                            <Loader />
                                        </div>
                                    ) : (
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={activeTab}
                                                initial={{ opacity: 0, x: activeTab === 'voucher' ? -12 : 12 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: activeTab === 'voucher' ? 12 : -12 }}
                                                transition={{ duration: 0.22 }}
                                                className="min-h-0 flex-1"
                                            >
                                            {sortedDisplayList.length > 0 ? (
                                                <div className="h-full overflow-y-auto pr-1">
                                                    <div className="space-y-3">
                                                        {sortedDisplayList.map((coupon) => {
                                                            const isMinimumOrderNotMet =
                                                                orderAmountBeforeVoucher < (coupon.minimumOrderAmount || 0)
                                                            return (
                                                            <div key={coupon.couponId}>
                                                                <VoucherCard
                                                                    data={coupon}
                                                                    onOpenCondition={onOpenCondition}
                                                                    hasCheckbox={true}
                                                                    hasConditionButton={true}
                                                                    isSelected={selectedCode === coupon.code}
                                                                    isMinimumOrderNotMet={isMinimumOrderNotMet}
                                                                    onClickCoupon={(c) => {
                                                                        if (isMinimumOrderNotMet) return;
                                                                        setSelectedCode(c.code)
                                                                        onClickCoupon(c.code)
                                                                    }}
                                                                />
                                                            </div>
                                                        )
                                                        })}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex h-full flex-col items-center">
                                                    <Image
                                                        src={appImages.cartEmpty}
                                                        width={102}
                                                        height={102}
                                                        alt="icon-empty"
                                                    />
                                                    <div className="mt-3 flex flex-col items-center">
                                                        <p className="text-base font-normal text-[#0A0A0A]">
                                                            {/* {activeTab === 'voucher'? 'Không có mã giảm giá' : 'Không có điểm để đổi'} */}
                                                            {activeTab === 'voucher'? 'Không có mã giảm giá' : 'Tính năng này sắp được ra mắt'}
                                                        </p>
                                                        <span className="text-sm font-normal text-[#737373]">
                                                            {/* {activeTab === 'voucher' ? 'Hiện tại bạn chưa có mã giảm giá nào' : 'Hiện tại bạn chưa có ưu đãi đổi điểm nào'} */}
                                                            {activeTab === 'voucher' ? 'Hiện tại bạn chưa có mã giảm giá nào' : ''}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                            </motion.div>
                                        </AnimatePresence>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}