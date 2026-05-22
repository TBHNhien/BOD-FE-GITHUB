'use client'

import { formatPrice } from '@/lib/helper'

interface OrderInfoCardProps {
  orderCode: string
  amount: number
}

export default function OrderInfoCard({ orderCode, amount }: OrderInfoCardProps) {
  return (
    <div className="rounded-[8px] bg-white shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]">
      <h3 className="px-4 py-3 text-base border-b font-bold text-[#000000E0]">
        Thông tin đơn hàng
      </h3>

      <div className="flex flex-col gap-2 p-4">
        <div>
          <p className="text-base text-[#737373]">Mã đơn hàng</p>
          <p className="text-base font-bold text-[#0A0A0A] mt-0.5">{orderCode}</p>
        </div>

        <div>
          <p className="text-base text-[#737373]">Số tiền</p>
          <p className="text-2xl font-bold text-[#EB5E25] mt-0.5">
            {formatPrice(amount)}
          </p>
        </div>
      </div>
    </div>
  )
}
