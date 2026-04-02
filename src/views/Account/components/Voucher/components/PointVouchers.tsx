'use client'

import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'

import { formatPrice } from '@/lib/helper'
import { Loader } from '@/components/loading/loading'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'

interface Props {
  data: Coupon[]
  loading: boolean
}

const PointVouchers = ({ data, loading }: Props) => {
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
            <div
              key={voucher.couponId}
              className={`relative flex overflow-hidden rounded-md border border-[#E5E5E5] bg-white shadow-sm transition-shadow hover:shadow-md 
              ${voucher.currentStatus === 'Active' ? '' : 'opacity-60'}`}
            >
              <div className="flex h-[96px] w-[90px] flex-col items-center justify-center bg-[#EB5E25] p-4 text-white md:h-[140px] md:w-[116px]">
                <Image
                  src={appImages.iconVoucher}
                  alt="voucher icon"
                  className="h-8 w-8 object-contain md:h-10 md:w-10"
                  width={40}
                  height={40}
                />
                <span className="text-center text-xs font-bold leading-4 md:text-sm md:leading-5">
                  {voucher.pointRequired || '--'} điểm
                </span>
              </div>

              <div className="relative flex h-[96px] flex-1 flex-col justify-between p-2 md:h-[140px] md:p-4">
                <div className="flex flex-col gap-1 md:gap-2">
                  <h3 className="text-sm font-bold leading-5 text-[#0A0A0A] md:text-lg md:leading-7">
                    {voucher.name || '--'}
                  </h3>
                  <p className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5">
                    Đơn từ: {formatPrice(voucher.minimumOrderAmount)}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Image
                    src={appImages.iconPoint}
                    alt="point icon"
                    className="object-contain"
                    width={20}
                    height={20}
                  />
                  <span className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5">
                    Đổi bằng {voucher.pointRequired || '--'} điểm
                  </span>
                </div>
              </div>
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
                Không có điểm để đổi
              </p>
              <span className="text-sm font-normal text-[#737373]">
                Hiện tại bạn chưa có ưu đãi đổi điểm nào
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PointVouchers
