import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { mockPointVouchers } from '@/constants/data'

export interface PointVoucherItem {
  id: string
  title: string
  minOrder: string
  points: number
  discountLabel: string
  isExpired: boolean
}

const PointVouchers = () => {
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
            30
          </span>
          <span className="block text-xs font-normal leading-4 text-[#737373]">
            điểm
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 md:gap-4">
        {mockPointVouchers.map((voucher) => (
          <div
            key={voucher.id}
            className={`relative flex overflow-hidden rounded-md border border-[#E5E5E5] bg-white shadow-sm transition-shadow hover:shadow-md 
              ${voucher.isExpired ? 'opacity-60' : ''}`}
          >
            <div
              className={`flex h-[96px] w-[90px] flex-col items-center justify-center bg-[#EB5E25] p-4 text-white md:h-[140px] md:w-[116px]`}
            >
              <Image
                src={appImages.iconVoucher}
                alt="voucher icon"
                className="h-8 w-8 object-contain md:h-10 md:w-10"
                width={40}
                height={40}
              />
              <span className="text-center text-xs font-bold leading-4 md:text-sm md:leading-5">
                {voucher.discountLabel}
              </span>
            </div>

            <div className="relative flex h-[96px] flex-1 flex-col justify-between p-2 md:h-[140px] md:p-4">
              <div className="flex flex-col gap-1 md:gap-2">
                <h3 className="text-sm font-bold leading-5 text-[#0A0A0A] md:text-lg md:leading-7">
                  {voucher.title}
                </h3>
                <p className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5">
                  {voucher.minOrder}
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
                  {voucher.points} điểm
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PointVouchers
