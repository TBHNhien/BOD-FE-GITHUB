'use client'

import { Clock3 } from 'lucide-react'

export default function PaymentExpiredPage({
  orderCode,
  onBack,
}: {
  orderCode: string
  onBack: () => void
}) {
  return (
    <div className="bg-[#FFF8F5] w-full py-3">
      <div className="container-page flex min-h-[50vh] flex-col items-center justify-center gap-4 py-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF3C7]">
          <Clock3 className="h-8 w-8 text-[#D97706]" strokeWidth={2} />
        </div>

        <h2 className="text-lg font-bold text-[#0A0A0A]">
          Mã QR đã hết hạn
        </h2>

        <p className="text-center text-sm text-[#737373]">
          Mã QR cho đơn hàng{' '}
          <span className="font-semibold text-[#0A0A0A]">{orderCode}</span>{' '}
          đã hết hạn.
          <br />
          Vui lòng quay lại để tạo đơn hàng mới.
        </p>

        <button
          type="button"
          onClick={onBack}
          className="mt-2 rounded-[8px] bg-[#EB5E25] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Quay về trang chủ
        </button>
      </div>
    </div>
  )
}
