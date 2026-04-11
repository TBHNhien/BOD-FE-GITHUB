import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import Image from 'next/image'

import { formatDate, formatPrice, getDiscountLabel } from '@/lib/helper'

interface VoucherCardProps {
  data: Coupon
  onOpenCondition?: (coupon: Coupon) => void
  hasCheckbox?: boolean
  hasConditionButton?: boolean
  isSelected?: boolean
  onClickCoupon?: (coupon: Coupon) => void
  type?: 'discount' | 'point'
}

const VoucherCard = ({
  data,
  onOpenCondition,
  hasCheckbox = false,
  hasConditionButton = false,
  isSelected = false,
  type = 'discount',
  onClickCoupon,
}: VoucherCardProps) => {
  return (
    <>
      <div className="flex items-center gap-4 overflow-hidden rounded-[8px] border border-[#E5E5E5] p-2 ">
        <div className="flex h-[90px] w-[90px] shrink-0 flex-col items-center justify-center rounded-[4px] bg-[#EB5E25] px-2 py-3 md:h-[114px] md:w-[114px] md:px-3 md:py-4">
          <Image
            src={appImages.iconTicketPercent}
            alt="icon-ticket"
            width={40}
            height={40}
            className="h-7 w-7 md:h-10 md:w-10"
          />
          <p className="text-center text-xs font-bold leading-4 text-white md:mt-3 md:text-sm md:leading-6">
            {type === 'discount'
              ? getDiscountLabel(data)
              : `${data?.pointRequired || '--'} điểm`}
          </p>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center justify-between gap-2 md:items-start md:gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-1 text-sm font-bold leading-5 text-[#0A0A0A] md:line-clamp-2 md:text-lg md:leading-7">
                {data?.name || '--'}
              </h3>
              <p className="text-sm font-normal leading-4 text-[#737373] md:text-sm md:leading-5">
                Đơn từ {formatPrice(data?.minimumOrderAmount || '--')}
              </p>
            </div>
            <input
              type="radio"
              name="address-select"
              checked={isSelected}
              onChange={() => onClickCoupon && onClickCoupon(data)}
              className={`h-5 w-5 cursor-pointer border border-[#E5E5E5] ${hasCheckbox ? '' : 'hidden'}`}
              style={{ accentColor: '#EB5E25' }}
            />
          </div>

          {type === 'discount' ? (
            <div className="flex flex-wrap items-center font-medium">
              <p className="text-xs leading-5 text-[#737373]">HSD:</p>
              <span className="ml-1 text-sm leading-6 text-[#737373]">
                {formatDate(data?.to)}
              </span>
              {hasConditionButton && (
                <button
                  className="p-2 text-xs font-medium text-[#E85D33] hover:underline md:text-sm"
                  onClick={() => onOpenCondition(data)}
                >
                  Điều kiện
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconPoint}
                alt="point icon"
                className="object-contain"
                width={20}
                height={20}
              />
              <span className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5">
                {data.pointRequired || '--'} điểm
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default VoucherCard
