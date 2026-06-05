import { appImages } from '@/constants/appInfo'
import { Coupon } from '@/interface/coupon'
import Image from 'next/image'

import { formatDate, formatPrice, getDiscountLabel } from '@/lib/helper'
import { Checkbox } from '@/components/ui/checkbox'

interface VoucherCardProps {
  data: Coupon
  onOpenCondition?: (coupon: Coupon) => void
  hasCheckbox?: boolean
  hasConditionButton?: boolean
  isSelected?: boolean
  isMinimumOrderNotMet?: boolean
  isPointInsufficient?: boolean
  onClickCoupon?: (coupon: Coupon) => void
  type?: 'discount' | 'point'
  handleExchange?: (id: number) => void
}

const VoucherCard = ({
  data,
  onOpenCondition,
  hasCheckbox = false,
  hasConditionButton = false,
  isSelected = false,
  type = 'discount',
  onClickCoupon,
  isMinimumOrderNotMet = false,
  isPointInsufficient = false,
  handleExchange,
}: VoucherCardProps) => {

  const handleCardClick = () => {
    if (!isMinimumOrderNotMet && !isPointInsufficient && onClickCoupon) {
      onClickCoupon(data);
    }
  };

  return (
    <>
      <div
        onClick={handleCardClick}
        className={`flex flex-col items-center gap-4 overflow-hidden rounded-[8px] border border-[#E5E5E5] p-2 ${
          isMinimumOrderNotMet || isPointInsufficient ? 'cursor-not-allowed' : 'cursor-pointer md:hover:border-[#EB5E25]'
        } ${isSelected ? 'border-[#EB5E25] bg-[#FFF8F5]' : ''} ${isPointInsufficient ? 'opacity-60 bg-gray-50/50' : ''}`}
      >
        <div className="flex w-full flex-row items-center gap-4">
          <div
            className={`flex h-[90px] w-[90px] shrink-0 flex-col items-center justify-center rounded-[4px] bg-[#EB5E25] px-2 py-3 md:h-[114px] md:w-[114px] md:px-3 md:py-4 ${
              isMinimumOrderNotMet || isPointInsufficient ? 'opacity-50' : ''
            }`}
          >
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
          <div className='flex flex-1 gap-2 items-center justify-between'>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-center justify-between gap-2 md:items-start md:gap-3">
                <div className="min-w-0 flex-1">
                  <h3
                    className={`line-clamp-1 text-sm font-bold leading-5  md:line-clamp-2 md:text-lg md:leading-7 ${
                      isMinimumOrderNotMet || isPointInsufficient ? 'text-[#737373]' : 'text-[#0A0A0A]'
                    }`}
                  >
                    {data?.name || '--'}
                  </h3>
                  <p className="text-sm font-normal leading-4 text-[#737373] md:text-sm md:leading-5">
                    Đơn từ {formatPrice(data?.minimumOrderAmount)}
                  </p>
                </div>

                {!isMinimumOrderNotMet && (
                  <Checkbox
                    checked={isSelected}
                    className={`h-5 w-5 rounded-full border-[#E5E5E5] data-[state=checked]:border-[#EB5E25] data-[state=checked]:bg-[#EB5E25] data-[state=checked]:text-white
                    ${hasCheckbox ? '' : 'hidden'}`}
                  />
                )}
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
                      onClick={(e) => {
                        e.stopPropagation(); 
                        onOpenCondition?.(data)
                      }}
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
            {type !== 'discount' && (
              <button
                disabled={isPointInsufficient}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isPointInsufficient) {
                    handleExchange?.(data.couponId);
                  }
                }}
                className={`border px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isPointInsufficient
                    ? 'border-[#E5E5E5] text-[#A3A3A3] cursor-not-allowed bg-gray-50'
                    : 'border-[#EB5E25] text-[#EB5E25] md:hover:bg-[#EB5E25] md:hover:text-[#fff]'
                }`}
              >
                Đổi
              </button>
            )}
          </div>
        </div>
        {isMinimumOrderNotMet && (
          <div className="w-full border-t border-dashed border-[#E5E5E5] pt-1">
            <p className="text-sm font-normal text-[#DC2626]">
              Chưa đạt giá trị đơn tối thiểu.
            </p>
          </div>
        )}
      </div>
    </>
  )
}

export default VoucherCard
