'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { exchangeVoucher, getListCoupon } from '@/actions/promotion'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import { AppDispatch, RootState } from '@/redux/store/store'
import VoucherCard from '@/views/Account/components/Voucher/components/VoucherCard'
import { VOUCHER_STATUS } from '@/views/Account/components/Voucher/types'
import { AnimatePresence, motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { getProfile } from '@/redux/store/slices/auth/auth.action'

import { formatPriceShort } from '@/lib/helper'

import { Loader } from '../loading/loading'
import { showCustomToast } from '../toast/CustomToast'
import { ERROR_CODE } from '@/constants/error'

interface Props {
  isOpen: boolean
  onClose: () => void
  onClickCoupon: (val: string) => void
  onOpenCondition: (coupon: Coupon) => void
  appliedCouponCode?: string | null
  orderAmountForMinimumOrder: number
}

type TabType = 'Discount' | 'PointExchange'

const PAGE_SIZE = 10

export default function VoucherModal(props: Props) {
  const { isOpen, onClose, onClickCoupon, onOpenCondition, appliedCouponCode } =
    props
  const { orderAmountForMinimumOrder } = props
  const dispatch = useDispatch<AppDispatch>()
  const basketId = useSelector((state: RootState) => state.cart.basketId)
  const auth = useSelector((state: RootState) => state.auth.user)
  const freePoint = auth?.rank?.freePoint || 0

  const [activeTab, setActiveTab] = useState<TabType>('Discount')
  const [selectedCode, setSelectedCode] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [exchangeLoading, setExchangeLoading] = useState(false);

  const [couponList, setCouponList] = useState<Coupon[]>([])
  const [page, setPage] = useState(1)
  const [totalPage, setTotalPage] = useState(1)
  const [loadingMore, setLoadingMore] = useState(false)

  const scrollContainerRef = useRef<HTMLDivElement | null>(null)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  const tabs: { key: TabType; label: string }[] = [
    { key: 'Discount', label: 'Mã giảm giá' },
    { key: 'PointExchange', label: 'Đổi điểm' },
  ]

  const fetchListCoupon = async (currentPage = 1, isLoadMore = false, type?: TabType) => {
    if (isLoadMore && loadingMore) return
    if (type === 'PointExchange' && !auth) {
      setCouponList([])
      return
    }
    try {
      if (isLoadMore) {
        setLoadingMore(true)
      } else if (!exchangeLoading) {
        setLoading(true)
      }
      const res = await getListCoupon(
        currentPage,
        PAGE_SIZE,
        type,
        VOUCHER_STATUS.ACTIVE,
        basketId
      )
      const items = res?.data?.items || []
      setCouponList((prev) =>
        isLoadMore ? [...prev, ...items] : items
      )
      setPage(currentPage)
      setTotalPage(res?.data?.totalPage || 1)
    } catch (error) {
      console.log(error)
    } finally {
      if (!exchangeLoading) {
        setLoading(false)
      }
      setLoadingMore(false)
    }
  }

  const sortedDisplayList = useMemo(() => {
    if (activeTab === 'PointExchange') {
      return [...couponList].sort((a, b) => {
        const canExchangeA = (a.pointRequired || 0) <= freePoint
        const canExchangeB = (b.pointRequired || 0) <= freePoint

        if (canExchangeA && !canExchangeB) return -1
        if (!canExchangeA && canExchangeB) return 1

        return (a.pointRequired || 0) - (b.pointRequired || 0)
      })
    }
    const activeNormalized = (appliedCouponCode ?? '').trim().toLowerCase()

    const isAppliedActive = (coupon: Coupon) =>
      activeNormalized !== '' &&
      coupon.code.trim().toLowerCase() === activeNormalized

    const isUsable = (coupon: Coupon) =>
      orderAmountForMinimumOrder >= (coupon.minimumOrderAmount || 0)

    const sortRank = (coupon: Coupon) => {
      if (isAppliedActive(coupon)) return 0
      if (isUsable(coupon)) return 1
      return 2
    }

    return [...couponList].sort((a, b) => {
      const diff = sortRank(a) - sortRank(b)
      if (diff !== 0) return diff
      return a.couponId - b.couponId
    })
  }, [couponList, orderAmountForMinimumOrder, appliedCouponCode, freePoint])

  const handleExchange = async (id: number) => {
      try {
        setExchangeLoading(true);
        const exchangedCoupon = couponList.find((c) => c.couponId === id)
        const res = await exchangeVoucher(id);
        if (res.success) {
          showCustomToast({
            message:"Đổi voucher thành công",
            type:"success"
          })
          await dispatch(getProfile())
          await fetchListCoupon(1, false, activeTab)
          if (exchangedCoupon) {
            onClickCoupon(exchangedCoupon.code)
          }
        }
      } catch (error:any) {
        if(error?.errors[0]?.code === ERROR_CODE.EXCHANGE_ALREADY_USED){
          showCustomToast({
            message:"Bạn đã đổi voucher này trước đó",
            type:"error"
          })
        }else if(error?.errors[0]?.code === ERROR_CODE.INSUFFICIENT_POINTS){
          showCustomToast({
            message:"Không đủ điểm để đổi voucher",
            type:"error"
          })
        }else{
          showCustomToast({
            message:"Đổi voucher thất bại",
            type:"error"
          })
        }
      } finally {
        setExchangeLoading(false);
      }
    }

  useEffect(() => {
    if (!isOpen) return

    setSelectedCode(appliedCouponCode || null)
    setPage(1)
    setTotalPage(1)
    setCouponList([])

    fetchListCoupon(1, false, activeTab)
  }, [isOpen, appliedCouponCode, activeTab, basketId, auth?.id])

  useEffect(() => {
    if (!isOpen) return
    if (loading) return
    if (page >= totalPage) return
    if (activeTab === 'PointExchange' && !auth) return

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0]

        if (target.isIntersecting && !loadingMore && page < totalPage) {
          fetchListCoupon(page + 1, true, activeTab)
        }
      },
      {
        root: scrollContainerRef.current,
        threshold: 0.1,
        rootMargin: '120px',
      }
    )

    const current = loadMoreRef.current

    if (current) {
      observer.observe(current)
    }

    return () => {
      if (current) {
        observer.unobserve(current)
      }
    }
  }, [isOpen, loading, loadingMore, page, totalPage, activeTab])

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

                <div className="shrink-0 px-6 pb-0 pt-4">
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
                <div
                  ref={scrollContainerRef}
                  className=' h-full p-4 flex flex-col gap-4 overflow-y-auto notification-scroll'>
                  {activeTab === 'PointExchange'  && auth && (
                    <div className="flex justify-between items-center p-4 border border-[#0CA74D] bg-[#EEFCF3] rounded-[8px] shadow-sm">
                      <p className="text-base font-normal text-[#000000]">
                        Điểm hiện có
                      </p>
                      <div className='flex items-center gap-2'>
                        <Image
                          src={appImages.lllustrations}
                          alt="lllustrations"
                          width={20}
                          height={20}
                          className='object-contain shrink-0'
                        />
                        <p className="text-base font-bold text-[#0A0A0A]">
                          {freePoint} <span className='text-[#737373]'>điểm</span>
                        </p>
                      </div>
                      
                    </div>
                  )}
                <div className="flex min-h-0 flex-1 flex-col">
                  {loading ? (
                    <div className="flex flex-1 items-center justify-center">
                      <Loader />
                    </div>
                  ) : (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{
                          opacity: 0,
                          x: activeTab === 'Discount' ? -12 : 12,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{
                          opacity: 0,
                          x: activeTab === 'PointExchange' ? 12 : -12,
                        }}
                        transition={{ duration: 0.22 }}
                        className="min-h-0 flex-1 "
                      >
                        {activeTab === 'Discount' ? (
                          sortedDisplayList.length > 0 ? (
                            <div className="h-full">
                              <div className="space-y-3">
                                {sortedDisplayList.map((coupon) => {
                                  const isMinimumOrderNotMet =
                                    orderAmountForMinimumOrder <
                                    (coupon.minimumOrderAmount || 0)
                                  return (
                                    <div key={coupon.couponId}>
                                      <VoucherCard
                                        data={coupon}
                                        onOpenCondition={onOpenCondition}
                                        hasCheckbox={true}
                                        hasConditionButton={true}
                                        isSelected={selectedCode === coupon.code}
                                        isMinimumOrderNotMet={
                                          isMinimumOrderNotMet
                                        }
                                        onClickCoupon={(c) => {
                                          if (isMinimumOrderNotMet) return
                                          setSelectedCode(c.code)
                                          onClickCoupon(c.code)
                                        }}
                                      />
                                    </div>
                                  )
                                })}
                              </div>
                              <div className="h-5 flex justify-center py-3">
                                {loadingMore && <Loader />}
                              </div>
                              <div ref={loadMoreRef} className="h-px" />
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
                                  Không có mã giảm giá
                                </p>
                              </div>
                            </div>
                          )
                        ) : (
                          !auth ? (
                            <div className="flex h-full items-center justify-center text-[#737373]">
                              Vui lòng đăng nhập để sử dụng tính năng này
                            </div>
                          ) : sortedDisplayList.length > 0 ? (
                            <div className=" relative h-full ">
                              {exchangeLoading && (
                                <div className='absolute top-0 left-0 z-10 h-full w-full bg-white/70 backdrop-blur-sm flex items-center justify-center'>
                                  <Loader />
                                </div>
                              )}
                              <div className="space-y-3">
                                {sortedDisplayList.map((coupon) => {
                                  const isPointInsufficient = (coupon.pointRequired || 0) > freePoint
                                  return (
                                    <div key={coupon.couponId}>
                                      <VoucherCard
                                        data={coupon}
                                        type='point'
                                        isPointInsufficient={isPointInsufficient}
                                        handleExchange={(id) => handleExchange(coupon.couponId)}
                                      />
                                    </div>
                                  )
                                })}
                              </div>
                             
                               <div className="h-5 flex justify-center py-3">
                                {loadingMore && <Loader />}
                              </div>
                              <div ref={loadMoreRef} className="h-px" />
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
                                  Không có voucher để đổi
                                </p>
                              </div>
                            </div>
                          )
                        )}
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
