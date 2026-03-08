'use client'

import { useEffect, useState } from 'react'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import Breadcrumb from '@/components/layout/breadcrumb'
import DiscountVouchers from './components/DiscountVouchers'
import PointVouchers from './components/PointVouchers'
import { VOUCHER_TABS, VoucherTab } from './types'

const Voucher = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)
  const [activeTab, setActiveTab] = useState<VoucherTab>(VOUCHER_TABS.DISCOUNT)

  useEffect(() => {
    setCrumb({
      name: 'Tài khoản',
      pathname: '/account',
      childName: 'Voucher',
    })
  }, [setCrumb])

  return (
    <div className="w-full bg-[#FFF8F5] p-4">
      <div className="container-page flex flex-col gap-3 !px-0">
        <Breadcrumb />
        <div className="flex w-full gap-6">
          <div className="hidden h-[580px] w-[256px] rounded-lg border border-red-800 p-4 md:block"></div>
          <div className="flex h-fit flex-1 flex-col rounded-md bg-white">
            <div className="flex items-center justify-between p-4">
              <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6 ">
                Voucher
              </h2>
            </div>

            <hr className="h-[1px] w-full bg-[#E5E5E5]" />

            <div className="flex flex-col gap-4 p-4 md:gap-6 md:px-6 md:py-4">
              <div className="flex">
                <button
                  onClick={() => setActiveTab(VOUCHER_TABS.DISCOUNT)}
                  className={`h-8 flex-1 text-center text-xs font-bold leading-4 transition-colors ${
                    activeTab === VOUCHER_TABS.DISCOUNT
                      ? 'border-b-2 border-[#E85D33] text-[#E85D33]'
                      : 'text-[#737373]'
                  }`}
                >
                  Mã giảm giá
                </button>
                <button
                  onClick={() => setActiveTab(VOUCHER_TABS.POINTS)}
                  className={`h-8 flex-1 text-center text-xs font-bold leading-4 transition-colors ${
                    activeTab === VOUCHER_TABS.POINTS
                      ? 'border-b-2 border-[#E85D33] text-[#E85D33]'
                      : 'text-[#737373]'
                  }`}
                >
                  Đổi điểm
                </button>
              </div>

              {activeTab === VOUCHER_TABS.DISCOUNT ? (
                <DiscountVouchers />
              ) : (
                <PointVouchers />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Voucher
