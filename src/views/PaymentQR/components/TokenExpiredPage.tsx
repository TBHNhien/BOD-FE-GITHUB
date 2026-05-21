'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCountdown } from '@/hook/useCountdown'

const REDIRECT_COUNTDOWN = 10

export default function TokenExpiredPage() {
  const router = useRouter()
  const { timeLeft } = useCountdown(REDIRECT_COUNTDOWN)

  useEffect(() => {
    if (timeLeft <= 0) {
      router.push('/')
    }
  }, [timeLeft, router])

  return (
    <div className="bg-[#FFF8F5] w-full py-3">
      <div className="container-page flex min-h-[50vh] flex-col items-center justify-center gap-4 py-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF3C7]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-[#D97706]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h2 className="text-lg font-bold text-[#0A0A0A]">
          Phiên thanh toán đã hết hạn
        </h2>

        <p className="text-center text-sm text-[#737373]">
          Phiên thanh toán này đã hết hạn.
          <br />
          Vui lòng quay về trang chủ để tạo đơn hàng mới.
        </p>

        <p className="text-center text-sm text-[#737373]">
          Tự động quay về trang chủ trong{' '}
          <span className="font-bold text-[#D97706]">{timeLeft}s</span>
        </p>

        <button
          type="button"
          onClick={() => router.push('/')}
          className="mt-2 rounded-[8px] bg-[#EB5E25] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Quay về trang chủ
        </button>
      </div>
    </div>
  )
}
