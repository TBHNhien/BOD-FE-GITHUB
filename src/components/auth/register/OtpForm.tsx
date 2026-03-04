'use client'

import { memo } from 'react'
import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import type { Control } from 'react-hook-form'
import type { OtpFormValues } from '@/views/Register/types'

interface OtpFormProps {
  control: Control<OtpFormValues>
  phoneValue: string
  otp: string[]
  otpError: string
  countdown: number
  otpRefs: React.MutableRefObject<Array<HTMLInputElement | null>>
  onOtpChange: (index: number, value: string) => void
  onOtpKeyDown: (index: number, e: React.KeyboardEvent<HTMLInputElement>) => void
  onOtpPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void
  onResend: () => void
  onSubmit: (e?: React.BaseSyntheticEvent) => void
}

function OtpForm({
  control,
  phoneValue,
  otp,
  otpError,
  countdown,
  otpRefs,
  onOtpChange,
  onOtpKeyDown,
  onOtpPaste,
  onResend,
  onSubmit,
}: OtpFormProps) {
  return (
    <div className="space-y-4">
      <p className="text-center text-[#737373]">
        Mã xác thực đã được gửi đến số điện thoại
        <br />
        <span className="font-semibold">+84{phoneValue.replace(/^0/, '')}</span>
        <br />
        Vui lòng kiểm tra tin nhắn và nhập mã xác thực vào đây
      </p>

      <form className="space-y-3 pb-0" onSubmit={onSubmit}>
        <FormField
          control={control}
          name="otpCode"
          render={() => (
            <FormItem>
              <FormLabel required className="sr-only">
                Mã OTP
              </FormLabel>
              <FormControl>
                <div className="flex justify-center !gap-2 sm:gap-2">
                  {otp.map((d, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        otpRefs.current[i] = el
                      }}
                      value={d || ''}
                      onChange={(e) => onOtpChange(i, e.target.value)}
                      onKeyDown={(e) => onOtpKeyDown(i, e)}
                      onPaste={onOtpPaste}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-white border text-center text-lg outline-none
                      ring-1 ring-[#FDDDC9]
                      focus-visible:ring-4 focus-visible:ring-[#FDDDC9] focus-visible:border-[#EB5E25]
                      ${otpError ? 'border-[#EB5E25]' : 'border-[#E5E5E5]'}
                    `}
                      inputMode="numeric"
                      maxLength={1}
                    />
                  ))}
                </div>
              </FormControl>
              <FormMessage className="text-center text-sm text-[#EB5E25]" />
            </FormItem>
          )}
        />

        <p className="text-center">
          Không nhận được mã?{' '}
          <button
            type="button"
            className={
              countdown > 0
                ? 'cursor-not-allowed text-[#EB5E25] opacity-70'
                : 'text-[#EB5E25]'
            }
            onClick={onResend}
            disabled={countdown > 0}
          >
            Gửi lại mã{' '}
            {countdown > 0 ? (
              <span className="text-[#737373]">(0:{String(countdown).padStart(2, '0')})</span>
            ) : (
              ''
            )}
          </button>
        </p>

        <Button
          type="submit"
          className="h-11 w-full rounded-lg bg-[#EB5E25] text-white hover:bg-[#FE7B2A]"
        >
          Tiếp tục
        </Button>
      </form>
    </div>
  )
}

export default memo(OtpForm)
