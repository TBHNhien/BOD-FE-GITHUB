'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useIsMobile } from '@/hook/useIsMobile'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

import { formatPrice } from '@/lib/helper'
import { Button } from '@/components/ui/button'
import { showCustomToast } from '@/components/toast/CustomToast'

import {
  RecurringOrder,
  RecurringOrderItem as RecurringOrderItemType,
} from '../type'
import { RECURRING_STATUS_UI } from './RecurringOrderList'
import { RecurringOrderEnumStatus } from '@/constants/order'

interface RecurringOrderItemProps {
  order: RecurringOrder
  handleCopy: (code: string) => void
}


export const mapOrderStatus = (status: string): RecurringOrderEnumStatus => {
  switch (status) {
    case "Active":
      return RecurringOrderEnumStatus.ACTIVE;

    case "Paused":
      return RecurringOrderEnumStatus.PAUSED;

    default:
      return RecurringOrderEnumStatus.ACTIVE;
  }
};

export const RecurringOrderItem = ({
  order,
  handleCopy,
}: RecurringOrderItemProps) => {
  const router = useRouter()
  const isMobile = useIsMobile()
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleExpandOrder = () => {
    setIsExpanded((prev) => !prev)
  }

  const renderItemPrice = (item: RecurringOrderItemType) => {
    const originalPrice = Number(item?.price || 0)
    const finalPrice = Number(originalPrice - Number(item?.discount || 0))
    const discountAmount = Number(item?.discount || 0)
    return (
      <div className="flex shrink-0 flex-col items-end">
        {discountAmount > 0 && originalPrice > finalPrice && (
          <span className="text-xs text-[#737373] line-through">
            {formatPrice(originalPrice)}
          </span>
        )}
        <span className="text-sm font-bold text-[#EB5E25]">
          {formatPrice(finalPrice)}
        </span>
      </div>
    )
  }

  const firstItem = order.items[0]
  const remainingItems = order.items.slice(1)
  const hasMoreThanOneItem = order.items.length > 1
  const statusEnum = mapOrderStatus(order.status);
  const statusUI = RECURRING_STATUS_UI[statusEnum]

  return (
    <div
      className={`flex flex-col rounded-[8px] border border-[#E5E5E5] p-4 transition-colors duration-300 ${
        isExpanded ? 'bg-[#F5F5F5]' : 'bg-white'
      }`}
    >
      <div className="flex min-h-[20px] w-full items-center justify-between">
        <div className="flex w-full items-center justify-between gap-2 md:w-[80%] md:justify-start">
          <div className="flex items-center gap-2">
            <p className="text-sm font-normal text-[#737373]">#{order.code}</p>
            <div
              className="h-3 w-3 cursor-pointer"
              onClick={() => handleCopy(order.code)}
            >
              <Image
                src={appImages.iconCopyGrey}
                alt="icon-copy"
                width={12}
                height={12}
              />
            </div>
          </div>

          <span
            className={`gap-1 rounded-[8px] border px-2 py-[2px] ${statusUI.border} ${statusUI.bg} flex h-[20px] items-center justify-center`}
          >
            <p className={`text-xs font-semibold ${statusUI.color}`}>
              {statusUI.label}
            </p>
          </span>
        </div>

        <button
          className="hidden items-center gap-2 md:flex"
          onClick={() =>
            router.push(`/account?tab=recurring-order&orderCode=${order.code}`)
          }
        >
          <p className="text-xs font-medium text-[#EB5E25]">Xem chi tiết</p>
          <Image
            src={appImages.chevronRightCart}
            alt="icon-chevron-right"
            width={16}
            height={16}
          />
        </button>
      </div>

      <div
        className="mt-2 flex w-full cursor-pointer items-center gap-3 p-2 md:cursor-default"
        onClick={() => {
          if (isMobile)
            router.push(`/account?tab=recurring-order&orderCode=${order.code}`)
        }}
      >
        <div className="relative flex h-[80px] w-[80px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#F5F5F5]">
          {firstItem?.imageUrl ? (
            <Image
              src={firstItem.imageUrl}
              alt={firstItem.name}
              fill
              className="object-contain"
            />
          ) : (
            <div className="text-xs text-[#A3A3A3]">No Image</div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="line-clamp-2 text-sm text-[#0A0A0A]">
            {firstItem?.name}
          </h3>
          <p className="mt-1 text-xs font-normal text-[#737373]">
            Chu kỳ:{' '}
            <span className="font-medium text-[#0A0A0A]">
              {order.frequency}
            </span>
          </p>
          <p className="text-xs font-normal text-[#737373]">
            Số lượng: {firstItem?.quantity}
          </p>
        </div>

        {renderItemPrice(firstItem)}
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && hasMoreThanOneItem && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col">
              {remainingItems.map((subItem, index) => (
                <div
                  key={`${order.id}-${subItem.productId}-${index}`}
                  className="flex w-full items-center gap-3 p-2"
                >
                  <div className="relative flex h-[80px] w-[80px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#F5F5F5]">
                    {subItem.imageUrl ? (
                      <Image
                        src={subItem.imageUrl}
                        alt={subItem.name}
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <div className="text-xs text-[#A3A3A3]">No Image</div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="line-clamp-2 text-sm text-[#0A0A0A]">
                      {subItem.name}
                    </h3>
                    <p className="text-xs font-normal text-[#737373]">
                      Số lượng: {subItem.quantity}
                    </p>
                  </div>

                  {renderItemPrice(subItem)}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasMoreThanOneItem && (
        <button
          className="flex w-full items-center justify-center gap-2 py-2"
          onClick={toggleExpandOrder}
        >
          <p className="text-xs font-medium text-[#EB5E25]">
            {isExpanded
              ? 'Thu gọn'
              : `Xem thêm ${remainingItems.length} sản phẩm`}
          </p>
          <ChevronDown
            stroke="#EB5E25"
            size={14}
            className={`transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      )}

      <div className="my-2 h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex flex-col items-start justify-between md:flex-row md:items-center">
        <p className="w-full text-xs font-normal text-[#737373] md:w-[50%]">
          Lần giao tiếp theo:{' '}
          <span className="font-medium text-[#0A0A0A]">
            {order.nextDelivery}
          </span>
        </p>

        <div className="mt-3 flex w-full flex-col items-stretch gap-3 md:ml-auto md:mt-0 md:w-auto md:flex-row md:items-center">
          {order.status === 'active' && (
            <Button className="order-2 w-full rounded-[8px] border border-[#E5E5E5] bg-white px-4 py-2 text-center text-sm font-medium text-[#0A0A0A] hover:bg-gray-50 md:order-1 md:w-auto">
              Tạm dừng
            </Button>
          )}
          {order.status === 'paused' && (
            <Button className="order-2 w-full rounded-[8px] bg-[#EB5E25] px-4 py-2 text-center text-sm font-medium text-[#FAFAFA] hover:bg-[#d9531e] md:order-1 md:w-auto">
              Tiếp tục
            </Button>
          )}

          <div className="order-1 flex w-full items-center justify-end gap-2 md:order-2">
            <p className="text-sm font-normal text-[#0A0A0A]">Thành tiền:</p>
            <span className="text-base font-bold text-[#EB5E25]">
              {formatPrice(Number(order.total || 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
