'use client'

import { getListCoupon } from '@/actions/promotion'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import { formatDate, formatPrice, formatPriceShort } from '@/lib/helper'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { Loader } from '../loading/loading'
import { Button } from '../ui/button'

interface Props {
  isOpen: boolean
  onClose: () => void
  onClickCoupon: (val: string) => void
  onOpenCondition: (coupon: Coupon) => void
}

type TabType = 'voucher' | 'point'

export default function VoucherModal(props: Props) {
    const { isOpen, onClose, onClickCoupon, onOpenCondition } = props

    const [activeTab, setActiveTab] = useState<TabType>('voucher')
    const [loading, setLoading] = useState(false)
    const [couponList, setCouponList] = useState<Coupon[]>([])
    const [pagination] = useState({
        page: 1,
        size: 10,
    })

    const tabs: { key: TabType; label: string }[] = [
        { key: 'voucher', label: 'Mã giảm giá' },
        { key: 'point', label: 'Đổi điểm' },
    ]

    const fetchListCoupon = async () => {
        setLoading(true)
        try {
            const res = await getListCoupon(pagination.page, pagination.size, 'Discount')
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

    useEffect(() => {
        if (!isOpen) 
            return
        fetchListCoupon()
    }, [isOpen])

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

                                <div className="shrink-0 px-6 pt-6 pb-3">
                                    <h3 className="text-lg font-bold text-[#0A0A0A]">
                                        Chọn mã giảm giá
                                    </h3>
                                </div>

                                <div className="shrink-0 border-b border-[#E5E5E5]">
                                    <div className="relative grid h-[48px] grid-cols-2">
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

                                <div className="h-[20px] w-full shrink-0 bg-[#FFF8F5]" />

                                <div className="flex min-h-0 flex-1 flex-col px-6 py-4">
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
                                            {displayList.length > 0 ? (
                                                <div className="h-full overflow-y-auto pr-1">
                                                    <div className="space-y-3">
                                                        {displayList.map((coupon) => (
                                                            <div
                                                                key={coupon.couponId}
                                                                className="my-3 flex min-h-[108px] overflow-hidden rounded-[8px] border border-[#E5E5E5] md:min-h-[140px]"
                                                            >
                                                                <div className="flex w-[98px] shrink-0 flex-col items-center justify-center bg-[#EB5E25] px-2 py-3 md:w-[120px] md:px-3 md:py-4">
                                                                    <Image
                                                                        src={appImages.iconTicketPercent}
                                                                        alt="icon-ticket"
                                                                        width={40}
                                                                        height={40}
                                                                        className="h-7 w-7 md:h-10 md:w-10"
                                                                    />
                                                                    <p className="mt-2 text-center text-sm font-bold text-white md:mt-3 md:text-base">
                                                                        {getCouponLabel(coupon)}
                                                                    </p>
                                                                </div>
                                                                <div className="flex min-w-0 flex-1 flex-col justify-between p-3 md:p-4">
                                                                    <div className="flex items-center md:items-start justify-between gap-2 md:gap-3">
                                                                        <div className="min-w-0 flex-1">
                                                                            <h3 className="line-clamp-1 text-[15px] font-bold text-[#0A0A0A] md:line-clamp-2 md:text-lg">
                                                                                {coupon.name}
                                                                            </h3>
                                                                            <p className="mt-1 text-sm font-normal text-[#737373] md:text-base">
                                                                                Đơn từ {formatPrice(coupon.minimumOrderAmount)}
                                                                            </p>
                                                                        </div>

                                                                        <Button
                                                                            className="h-[36px] min-w-[84px] shrink-0 rounded-[8px] border border-[#EB5E25] bg-transparent px-3 text-sm font-medium text-[#EB5E25] hover:bg-[#FFF8F5] md:h-[40px] md:min-w-[87px]"
                                                                            onClick={() => onClickCoupon(coupon.code)}
                                                                        >
                                                                            {coupon.type === 'RewardPointExchange' ? 'Đổi' : 'Áp dụng'}
                                                                        </Button>
                                                                    </div>

                                                                    <div className="mt-3 flex flex-wrap items-center text-sm font-medium md:mt-4">
                                                                        <p className="text-[#737373]">HSD:</p>
                                                                        <span className="ml-1 text-[#737373]">{formatDate(coupon.to)}</span>
                                                                        <button
                                                                            type="button"
                                                                            className="ml-3 text-sm font-medium text-[#EB5E25]"
                                                                            onClick={() => onOpenCondition(coupon)}
                                                                        >
                                                                            Điều kiện
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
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
                                                            {activeTab === 'voucher'? 'Không có mã giảm giá' : 'Không có điểm để đổi'}
                                                        </p>
                                                        <span className="text-sm font-normal text-[#737373]">
                                                            {activeTab === 'voucher' ? 'Hiện tại bạn chưa có mã giảm giá nào' : 'Hiện tại bạn chưa có ưu đãi đổi điểm nào'}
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