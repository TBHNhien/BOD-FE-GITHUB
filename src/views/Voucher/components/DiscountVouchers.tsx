import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { mockVouchers } from '@/constants/data'
import { VOUCHER_TYPES, VoucherType } from '../types'

export interface VoucherItem {
  id: string
  type: VoucherType
  title: string
  minOrder: string
  expiry: string
  discountLabel: string
  isExpired: boolean
}

const DiscountVouchers = () => {
  return (
    <div className="flex flex-col gap-2 md:gap-6">
      {mockVouchers.map((voucher) => (
        <div
          key={voucher.id}
          className={`relative flex overflow-hidden rounded-md border border-[#E5E5E5] bg-white shadow-sm 
            transition-shadow hover:shadow-md ${voucher.isExpired ? 'opacity-60' : ''}`}
        >
          <div
            className={`flex h-[96px] w-[90px] flex-col items-center justify-center p-4 md:h-[140px] md:w-[116px] ${voucher.type === VOUCHER_TYPES.DISCOUNT ? 'bg-[#EB5E25]' : 'bg-[#028037]'} text-white`}
          >
            {voucher.type === VOUCHER_TYPES.DISCOUNT ? (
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
              {voucher.discountLabel}
            </span>
          </div>

          <div className="relative flex h-[96px] flex-1 flex-col justify-between p-2 md:h-[140px] md:p-4">
            <div className="flex flex-col gap-1 md:gap-2">
              <h3 className=" text-sm font-bold leading-5 text-[#0A0A0A] md:text-lg md:leading-7">
                {voucher.title}
              </h3>
              <p className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5 ">
                {voucher.minOrder}
              </p>
            </div>

            <div className="flex h-8 items-center md:h-10">
              <span className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5 ">
                HSD: {voucher.expiry}
              </span>
              <button className="p-2 text-xs font-medium text-[#E85D33] hover:underline md:text-sm">
                Điều kiện
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DiscountVouchers
