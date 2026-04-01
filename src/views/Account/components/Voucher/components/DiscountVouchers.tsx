'use client'

import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import { formatDate, formatPrice, formatPriceShort } from '@/lib/helper'
import { Loader } from '@/components/loading/loading'

interface Props {
  data: Coupon[]
  loading: boolean
}

const DiscountVouchers = ({ data, loading }: Props) => {


  const getDiscountLabel = (voucher: Coupon) => {
    const voucherName = voucher?.name || ''
    const percentMatch = voucherName.match(/(\d+(?:[.,]\d+)?)\s*%/)

    if (percentMatch?.[1]) {
      const percentValue = percentMatch[1].replace(',', '.')
      return `GIẢM ${percentValue}%`
    }

    if (voucher?.discountAmount) {
      return `GIẢM ${formatPriceShort(voucher.discountAmount)}`
    }

    return '--'
  }

  return (
    <div className="flex flex-col gap-2 md:gap-6">
      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader />
        </div>
      ) : data.length > 0 ? (
        data.map((voucher) => (
          <div
            key={voucher.couponId}
            className={`relative flex overflow-hidden rounded-md border border-[#E5E5E5] bg-white shadow-sm 
            transition-shadow hover:shadow-md ${voucher.currentStatus === 'Active' ? '' : 'opacity-60'}`}
          >
            <div
              className={`flex h-[96px] w-[90px] flex-col items-center justify-center gap-2 p-4 md:h-[140px] md:w-[116px] 
                ${voucher.type === 'DirectDiscount' ? 'bg-[#EB5E25]' : 'bg-[#028037]'} text-white`}
            >
              {voucher.type === 'DirectDiscount' ? (
                <Image
                  src={appImages.iconVoucher}
                  alt="voucher icon"
                  className="h-8 w-8 object-contain md:h-10 md:w-10"
                  width={40}
                  height={40}
                />
              ) : (
                <Image
                  src={appImages.iconDelivery}
                  alt="voucher icon"
                  className="h-8 w-8 object-contain md:h-10 md:w-10"
                  width={40}
                  height={40}
                />
              )}
              <span className="text-center text-xs font-bold leading-4 md:text-sm md:leading-5">
                {getDiscountLabel(voucher)}
              </span>
            </div>

            <div className="relative flex h-[96px] flex-1 flex-col justify-between p-2 md:h-[140px] md:p-4">
              <div className="flex flex-col gap-1 md:gap-2">
                <h3 className=" text-sm font-bold leading-5 text-[#0A0A0A] md:text-lg md:leading-7">
                  {voucher.name || '--'}
                </h3>
                <p className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5 ">
                  Đơn từ: {formatPrice(voucher?.minimumOrderAmount) || '--'}
                </p>
              </div>

              <div className="flex h-8 items-center md:h-10">
                <span className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5 ">
                  HSD: {formatDate(voucher?.to) || '--'}
                </span>
                <button className="p-2 text-xs font-medium text-[#E85D33] hover:underline md:text-sm">
                  Điều kiện
                </button>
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
