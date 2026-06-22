'use client'

import { Loader } from '@/components/loading/loading'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import Image from 'next/image'
import VoucherCard from './VoucherCard'

interface Props {
  data: Coupon[]
  loading: boolean
  onOpenCondition: (coupon: Coupon) => void
}

const DiscountVouchers = ({ data, loading, onOpenCondition }: Props) => {

  return (
    <div className="flex flex-col gap-2 md:gap-6 min-h-[500px]">
      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader />
        </div>
      ) : data.length > 0 ? (
        data.map((voucher) => (
           <div key={voucher.couponId}>
              <VoucherCard
                data={voucher}
                onOpenCondition={onOpenCondition}
                hasConditionButton={true}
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
              Không có mã giảm giá
            </p>
            <span className="text-sm font-normal text-[#737373]">
              Hiện tại bạn chưa có mã giảm giá nào
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default DiscountVouchers
