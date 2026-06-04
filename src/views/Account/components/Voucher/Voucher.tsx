'use client'

import { useEffect, useState } from 'react'
import { exchangeVoucher, getListCoupon } from '@/actions/promotion'
import { Coupon } from '@/interface/coupon'
import { AnimatePresence, motion } from 'framer-motion'
import DiscountVouchers from './components/DiscountVouchers'
import PointVouchers from './components/PointVouchers'
import { VOUCHER_STATUS, VOUCHER_TABS, VoucherTab } from './types'
import VoucherDetailModal from '@/components/voucher/VoucherDetailModal'
import { toast } from 'react-toastify'

const Voucher = () => {
  const [activeTab, setActiveTab] = useState<VoucherTab>(VOUCHER_TABS.DISCOUNT)
  const [discountVouchers, setDiscountVouchers] = useState<Coupon[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [isVoucherDetailOpen, setIsVoucherDetailOpen] = useState(false);
  const [exchangeLoading, setExchangeLoading] = useState(false);
  let voucherCode = ""

  useEffect(() => {
    const fetchListCoupon = async () => {
      setLoading(true)
      try {
        const res = await getListCoupon(1, 5, activeTab, VOUCHER_STATUS.ACTIVE)
        if (res.success) {
          const items: Coupon[] = res?.data?.items || []
          setDiscountVouchers(items)
        }
      } catch (error) {
        console.log(error)
        setDiscountVouchers([])
      } finally {
        setLoading(false)
      }
    }
    fetchListCoupon()
  }, [activeTab])

  const handleOpenCondition = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setIsVoucherDetailOpen(true);
  };

  const closeVoucherDetailModal = () => {
    setIsVoucherDetailOpen(false);
  };

  const handleBackToVoucherList = () => {
    setIsVoucherDetailOpen(false);
  };
  const handleExchange = async (id: number) => {
    try {
      setExchangeLoading(true);
      const res = await exchangeVoucher(id);
      if (res.success) {
        toast.success("Đổi voucher thành công");
      }
    } catch (error) {
      toast.error("Đổi voucher thất bại");
    } finally {
      setExchangeLoading(false);
    }
  }

  return (
    <>
    <div className="flex flex-col items-center rounded-md bg-white">
      <div className="flex w-full p-4">
        <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
          Voucher
        </h2>
      </div>

      <hr className="h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex w-full flex-col gap-4 p-4 md:gap-6 md:px-6 md:py-4">
        <div className="border-b border-[#E5E5E5]">
          <div className="relative grid h-8 grid-cols-2">
            <button
              type="button"
              onClick={() => setActiveTab(VOUCHER_TABS.DISCOUNT)}
              className="relative flex h-full items-center justify-center"
            >
              <motion.span
                animate={{
                  color:
                    activeTab === VOUCHER_TABS.DISCOUNT ? '#E85D33' : '#737373',
                }}
                transition={{ duration: 0.2 }}
                className={`text-sm leading-4 ${
                  activeTab === VOUCHER_TABS.DISCOUNT
                    ? 'font-bold'
                    : 'font-medium'
                }`}
              >
                Mã giảm giá
              </motion.span>

              {activeTab === VOUCHER_TABS.DISCOUNT && (
                <motion.div
                  layoutId="account-voucher-tab-indicator"
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-[#E85D33]"
                  transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab(VOUCHER_TABS.POINTEXCHANGE)}
              className="relative flex h-full items-center justify-center"
            >
              <motion.span
                animate={{
                  color:
                    activeTab === VOUCHER_TABS.POINTEXCHANGE
                      ? '#E85D33'
                      : '#737373',
                }}
                transition={{ duration: 0.2 }}
                className={`text-sm leading-4 ${
                  activeTab === VOUCHER_TABS.POINTEXCHANGE
                    ? 'font-bold'
                    : 'font-medium'
                }`}
              >
                Đổi điểm
              </motion.span>

              {activeTab === VOUCHER_TABS.POINTEXCHANGE && (
                <motion.div
                  layoutId="account-voucher-tab-indicator"
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-[#E85D33]"
                  transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{
              opacity: 0,
              x: activeTab === VOUCHER_TABS.DISCOUNT ? -12 : 12,
            }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: activeTab === VOUCHER_TABS.DISCOUNT ? 12 : -12,
            }}
            transition={{ duration: 0.22 }}
          >
            {activeTab === VOUCHER_TABS.DISCOUNT ? (
              <DiscountVouchers 
                data={discountVouchers} 
                loading={loading} 
                onOpenCondition={handleOpenCondition} />
            ) : (
              <PointVouchers 
                data={discountVouchers} 
                loading={loading} 
                handleExchange={handleExchange}/>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
    <VoucherDetailModal
      data={selectedCoupon}
      isOpen={isVoucherDetailOpen}
      onClose={closeVoucherDetailModal}
      onBack={handleBackToVoucherList}
    />
    </>
  )
}

export default Voucher
