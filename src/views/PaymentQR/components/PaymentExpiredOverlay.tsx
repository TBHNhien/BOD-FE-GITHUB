'use client'

import { AlertCircle } from 'lucide-react'

interface PaymentExpiredOverlayProps {
  message?: string
}

export default function PaymentExpiredOverlay({ message }: PaymentExpiredOverlayProps) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-[8px] bg-white/80 backdrop-blur-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEE2E2]">
        <AlertCircle className="h-6 w-6 text-[#DC2626]" strokeWidth={2} />
      </div>
      <p className="mt-3 text-center text-sm font-medium text-[#DC2626]">
        {message || 'Mã QR đã hết hạn'}
      </p>
      <p className="mt-1 text-center text-xs text-[#737373]">
        Vui lòng quay lại để tạo đơn hàng mới.
      </p>
    </div>
  )
}
