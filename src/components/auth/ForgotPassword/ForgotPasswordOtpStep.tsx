'use client'

import { Button } from '@/components/ui/button'
import OTPInput from '@/components/ui/otp-input'
import { formatCountdown } from '@/lib/helper'
import { formatVnPhoneToE164 } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface Props {
    phone: string
    error?: string
    onVerify: (otp: string) => void
    onResend?: () => Promise<void> | void
    onSwitchLogin?: () => void
    onBack?: () => void
    onClearError?: () => void
    resendLoading?: boolean
}
export default function ForgotPasswordOtpStep({
  phone,
  error,
  onVerify,
  onResend,
  onSwitchLogin,
  onBack,
  onClearError,
  resendLoading = false,
}: Props) {
  const [otp, setOtp] = useState('')
  const [timeLeft, setTimeLeft] = useState(90)

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  const handleChangeOtp = (value: string) => {
    setOtp(value);
    onClearError?.();
  }

  const handleResend = async () => {
    if (resendLoading) 
      return

    try {
      await onResend?.()
      setTimeLeft(90)
      setOtp('')
      onClearError?.()
    } catch(e) {
      console.log(e)
    }
  }

  const handleSubmit = () => {
    if (otp.length !== 4) return
    onVerify(otp)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-center text-lg font-bold leading-7 text-[#0A0A0A]">
        Khôi phục mật khẩu
      </h2>
      <div className="flex flex-col items-center gap-4">
        <div>
          <p className="text-center text-sm font-normal leading-5 text-[#737373]">
            Mã xác thực đã được gửi đến số điện thoại
          </p>
          <p className="text-center text-sm font-bold leading-5 text-[#737373]">
            {formatVnPhoneToE164(phone)}
          </p>
          <p className="text-center text-sm leading-5 text-[#737373]">
            Vui lòng kiểm tra tin nhắn và nhập mã xác thực vào đây
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <OTPInput value={otp} onChange={handleChangeOtp} onComplete={handleSubmit} error={!!error} />
          {error && (
            <p className="text-sm text-[#DC2626] text-center leading-5">{error}</p>
          )}
        </div>

        <p className="text-sm font-normal leading-5 text-[#0A0A0A]">
          Không nhận được mã?{' '}
          {timeLeft > 0 ? (
            <>
              <span className="font-medium text-[#EB5E25]">Gửi lại mã</span>
              <span className="font-normal text-[#737373]">
                {` (${formatCountdown(timeLeft)}) `}
              </span>
            </>
          ) : (
           <button
              type="button"
              onClick={handleResend}
              disabled={resendLoading}
              className="font-bold text-[#EB5E25] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {resendLoading ? 'Đang gửi...' : 'Gửi lại mã'}
            </button>
          )}
        </p>

        <Button
          onClick={handleSubmit}
          disabled={otp.length < 4}
          className="h-10 w-full cursor-pointer rounded-[8px] bg-[#EB5E25] text-sm font-medium text-[#FAFAFA] hover:bg-[#EB5E25] hover:opacity-85"
        >
          Tiếp Tục
        </Button>

        <Button
          onClick={onBack}
          className="h-5 w-full cursor-pointer rounded-[8px] bg-white text-sm font-medium text-[#EB5E25] hover:bg-white"
        >
          Quay về
        </Button>
      </div>
    </div>
  )
}
