'use client'

import { formatPrice } from '@/lib/helper'
import { showCustomToast } from '@/components/toast/CustomToast'
import Image from 'next/image'

interface BankTransferInfoProps {
  amount: number
  orderCode: string
  disabled?: boolean
}

const BANK_INFO = {
  bankName: 'Ngân hàng Vietin Bank chi nhánh 9 TP HCM',
  accountHolder: 'CÔNG TY CỔ PHẦN MEBI FARM',
}

export default function BankTransferInfo({ amount, orderCode, disabled }: BankTransferInfoProps) {
  const accountNumber = `8MEB469${orderCode}`;
  const orderDescription = `Thanh toan don hang ${orderCode}`

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showCustomToast({
        message: `Đã sao chép ${label}`,
        type: 'success',
      })
    } catch {
      showCustomToast({
        message: 'Sao chép thất bại',
        type: 'error',
      })
    }
  }

  return (
    <div className="w-full">
      <InfoRow label="Ngân hàng">
        <div className="flex items-center gap-2">
          <div className='w-6 h-6 flex items-center justify-center rounded-sm border border-[#E5E5E5]'>
            <Image
              src="/images/icon-payment/logo-vietinbank.png"
              alt="Vietin Bank"
              width={18}
              height={6}
            />
          </div>
          <p className="text-base font-bold text-[#0A0A0A]">
            {BANK_INFO.bankName}
          </p>
        </div>
      </InfoRow>

      <InfoRow label="Chủ tài khoản">
        <p className="text-base font-bold text-[#0A0A0A]">
          {BANK_INFO.accountHolder}
        </p>
      </InfoRow>

      <InfoRow
        label="Số tài khoản"
        copyable
        disabled={disabled}
        onCopy={() => handleCopy(accountNumber, 'số tài khoản')}
      >
        <p className="text-base font-bold text-[#0A0A0A]">
          {accountNumber}
        </p>
      </InfoRow>

      <InfoRow
        label="Số tiền"
        copyable
        disabled={disabled}
        onCopy={() => handleCopy(String(amount), 'số tiền')}
      >
        <p className="text-base font-bold text-[#EB5E25]">
          {formatPrice(amount)}
        </p>
      </InfoRow>

      <InfoRow
        label="Mô tả đơn hàng"
        copyable
        disabled={disabled}
        onCopy={() => handleCopy(orderDescription, 'mô tả đơn hàng')}
        isLast
      >
        <p className="text-base font-bold text-[#0A0A0A]">
          {orderDescription}
        </p>
      </InfoRow>
    </div>
  )
}

function InfoRow({
  label,
  children,
  copyable,
  onCopy,
  isLast,
  disabled,
}: {
  label: string
  children: React.ReactNode
  copyable?: boolean
  onCopy?: () => void
  isLast?: boolean
  disabled?: boolean
}) {
  return (
    <div className={`flex items-start justify-between gap-2 py-3 ${!isLast ? 'border-b border-[#F5F5F5]' : ''}`}>
      <div className="flex-1">
        <p className="mb-0.5 text-base text-[#737373]">{label}</p>
        <div className="flex items-center justify-between">
          {children}
          {copyable && onCopy && (
            <button
              type="button"
              onClick={onCopy}
              disabled={disabled}
              className="flex shrink-0 items-center gap-1 rounded-[6px] border border-[#E5E5E5] px-3 py-1.5 text-sm text-[#171717] transition-colors bg-[#F5F5F5] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              Sao chép
            </button>
          )}
        </div>

      </div>
    </div>
  )
}
