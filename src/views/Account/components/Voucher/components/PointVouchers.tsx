'use client'

import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'

import { formatPrice } from '@/lib/helper'
import { Loader } from '@/components/loading/loading'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'
import VoucherCard from './VoucherCard'

interface Props {
  data: Coupon[]
  loading: boolean
  handleExchange: (id: number) => void
}

const PointVouchers = ({ data, loading, handleExchange }: Props) => {
  const user = useSelector((state: RootState) => state.auth.user)
  
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex items-center justify-between rounded-md border border-[#E5E5E5] bg-white px-4 py-2 shadow-sm md:p-4">
        <h3 className="text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-7">
          Điểm hiện có
        </h3>
        <div className="flex items-center gap-1">
          <Image
            src={appImages.iconPoint}
            alt="point icon"
            className="object-contain"
            width={20}
            height={20}
          />
          <span className="text:base text-sm  font-bold leading-6 text-[#E85D33] md:text-lg">
            {user?.rank?.freePoint || 0}
          </span>
          <span className="block text-xs font-normal leading-4 text-[#737373]">
            điểm
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 md:gap-4">
        {loading ? (
          <div className="flex flex-1 items-center justify-center">
            <Loader />
          </div>
        ) : data.length > 0 ? (
          data.map((voucher) => (
            <div key={voucher.couponId}>
              <VoucherCard
                data={voucher}
                type='point'
                handleExchange={() => handleExchange(voucher.couponId)}
              />
            </div>
          ))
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
                {/* Không có điểm để đổi */}
                Tính năng này sắp được ra mắt
              </p>
              <span className="text-sm font-normal text-[#737373]">
                {/* Hiện tại bạn chưa có ưu đãi đổi điểm nào */}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PointVouchers
