'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useIsMobile } from '@/hook/useIsMobile'

import { formatPrice } from '@/lib/helper'
import { Button } from '@/components/ui/button'
import { showCustomToast } from '@/components/toast/CustomToast'

import { RecurringOrder, ScheduleConfig } from '../type'
import { buildScheduleMessage } from '@/views/Account/components/RecurringOrder/helper'
import DeleteModal from '@/components/modal/deleteModal'

interface RecurringOrderItemProps {
  order: RecurringOrder
  handleCopy: (code: string) => void
  handleToggle: (id: string) => void
  handlePauseClick?: (id: string) => void
}

export const RecurringOrderItem = ({
  order,
  handleCopy,
  handleToggle,
  handlePauseClick,
}: RecurringOrderItemProps) => {
  const router = useRouter()
  const isMobile = useIsMobile()

  const getStatusUI = (isActive: boolean | null) => {
    if (isActive === true) {
      return {
        label: 'Đang hoạt động',
        color: 'text-[#10B981]',
        bg: 'bg-[#D1FAE5]',
        border: 'border-[#10B981]',
      }
    }
    if (isActive === false) {
      return {
        label: 'Không hoạt động',
        color: 'text-[#737373]',
        bg: 'bg-[#F5F5F5]',
        border: 'border-[#E5E5E5]',
      }
    }
    return {
      label: 'Đã hủy',
      color: 'text-[#EF4444]',
      bg: 'bg-[#FEE2E2]',
      border: 'border-[#EF4444]',
    }
  }

  const statusUI = getStatusUI(order.isActive)

  return (
    <div className="flex flex-col rounded-[8px] border border-[#E5E5E5] p-4 bg-white transition-colors duration-300">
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
            router.push(`/account?tab=recurring-order&orderId=${order.id}`)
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
        className="mt-4 flex w-full cursor-pointer flex-col gap-2 md:cursor-default"
        onClick={() => {
          if (isMobile)
            router.push(`/account?tab=recurring-order&orderId=${order.id}`)
        }}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="line-clamp-2 text-base font-bold text-[#0A0A0A]">
            Đơn hàng định kỳ - {order.buyerName}
          </h3>
          <p className="text-sm font-normal text-[#737373]">
            Địa chỉ: <span className="text-[#0A0A0A]">{order.address}</span>
          </p>
          <p className="text-sm font-normal text-[#737373]">
            Sản phẩm: <span className="text-[#0A0A0A]">{order.productCount} sản phẩm</span>
          </p>
          <p className="text-sm font-normal text-[#737373]">
            Lịch định kì: <span className="font-medium text-[#0A0A0A]">{buildScheduleMessage(order.scheduleConfig, order.frequency )}</span>
          </p>
          <p className="text-sm font-normal text-[#737373]">
            Đơn đã tạo: <span className='font-medium text-[#0A0A0A]'>{order.totalOrdersCreated} đơn</span> 
          </p>
        </div>
      </div>

      <div className="my-3 h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex flex-col items-start justify-between md:flex-row md:items-center">
        <div className='flex flex-col gap-1 w-full'>
          <p className='text-xs'>
            <span className="text-[#737373]">Ngày tạo:</span> {new Date(order.createdTime).toLocaleString('vi-VN')}
          </p>
          <p className="w-full text-xs font-normal text-[#737373]">
            Lần cuối tạo đơn hàng:{' '}
            <span className="font-medium text-[#0A0A0A]">
              {order.lastExecutedTime ? new Date(order.lastExecutedTime).toLocaleString('vi-VN') : '--'}
            </span>
          </p>
          
        </div>

        <div className="mt-3 flex w-full flex-col items-stretch justify-end gap-3 md:ml-auto md:mt-0 md:flex-row md:items-center">
          {order.isActive === true && (
            <Button 
              onClick={() => handlePauseClick ? handlePauseClick(order.id.toString()) : handleToggle(order.id.toString())}
            className="order-2 h-8 w-full rounded-[8px] border border-[#E5E5E5] bg-white px-4 py-2 text-center text-sm font-medium text-[#0A0A0A] hover:bg-gray-50 md:order-1 md:w-auto">
              Tạm dừng
            </Button>
          )}
          {order.isActive === false && (
            <Button 
              onClick={() => handleToggle(order.id.toString())}
            className="order-2 h-8 w-full rounded-[8px] bg-[#EB5E25] px-4 py-2 text-center text-sm font-medium text-[#FAFAFA] hover:bg-[#d9531e] md:order-1 md:w-auto">
              Tiếp tục
            </Button>
          )}

          <div className="order-1 flex w-fit items-center justify-end gap-2 md:order-2">
            <p className="text-sm font-normal text-[#0A0A0A]">Thành tiền:</p>
            <span className="text-base font-bold text-[#EB5E25]">
              {formatPrice(Number(order.totalAmount || 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
