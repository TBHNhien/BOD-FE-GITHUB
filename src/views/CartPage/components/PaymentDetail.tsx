'use client'
import { Button } from '@/components/ui/button'
import { appImages } from '@/constants/appInfo'
import { calculateOrderPoint, formatPrice } from '@/lib/helper'
import { RootState } from '@/redux/store/store'
import Image from 'next/image'
import Link from 'next/link'
import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'

interface Props {
  paymentText: string
  isCheckout?: boolean
  loading?: boolean
  onCheckout?: () => void
  showDeliveryFee?: boolean
  isExceedLimitMessage?: boolean
  summary: {
    subtotal: number
    productDiscount?: number
    voucherDiscount?: number
    deliveryFee?: number
    total: number
  }
}
const PaymentDetail = (props: Props) => {
  const {
    summary,
    paymentText,
    isCheckout,
    loading,
    showDeliveryFee = true,
    isExceedLimitMessage,
    onCheckout,
  } = props

  const user = useSelector((state: RootState) => state.auth.user)

  const currentRank = user?.rank?.currentRank
  const bonusPointPercentage = Number(currentRank?.bonusPointPercentage ?? 1)
  const ratio = Number(currentRank?.ratio ?? 1000)

  const earnedPoint = useMemo(() => {
    return calculateOrderPoint({
      total: Number(summary.subtotal || 0),
      voucherDiscount: summary.voucherDiscount,
      bonusPointPercentage,
      ratio,
    })
  }, [summary.total, summary.deliveryFee, bonusPointPercentage, ratio])

    return (
        <div className='w-full rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]'>
            <div className='border-b px-4 py-3'>
                <h3 className='text-base font-bold text-[#0A0A0A]'>Chi tiết thanh toán</h3>
            </div>

            <div className='flex flex-col gap-2 px-4 py-3'>
                <div className='flex justify-between'>
                    <h3 className='text-base font-normal text-[#737373]'>{isCheckout ? 'Tổng tiền hàng' : 'Tạm tính'}</h3>
                    <span className='text-base font-normal text-[#0A0A0A]'>
                        {formatPrice(summary.subtotal)}
                    </span>
                </div>

                {!!summary.productDiscount && summary.productDiscount > 0 && !isCheckout && (
                    <div className='flex justify-between'>
                        <h3 className='text-base font-normal text-[#737373]'>Giảm giá sản phẩm</h3>
                        <span className='text-base font-normal text-[#16A34A]'>
                        -{formatPrice(summary.productDiscount)}
                        </span>
                    </div>
                )}


                {summary.voucherDiscount ? (
                    <div className='flex justify-between'>
                        <h3 className='text-base font-normal text-[#737373]'>Voucher giảm giá</h3>
                        <span className='text-base font-normal text-[#16A34A]'>
                        -{formatPrice(summary.voucherDiscount)}
                        </span>
                    </div>
                ) : null}

                {(summary.deliveryFee !== 0 || isExceedLimitMessage) && showDeliveryFee && (
                    <div className='flex justify-between'>
                        <h3 className='text-base font-normal text-[#737373]'>Phí vận chuyển</h3>
                        <span className={`text-base font-normal ${isExceedLimitMessage ? 'shrink-0 text-[#EA580C] italic' : 'text-[#0A0A0A]'}`}>
                        {isExceedLimitMessage ? 'Thỏa thuận sau' : formatPrice(summary.deliveryFee || 0)}
                        </span>
                    </div>
                )}
                
                <div className='flex justify-between border-t pt-2'>
                    <h3 className='text-base font-normal text-[#0A0A0A]'>Tổng tiền</h3>
                    <span className='text-base font-bold text-[#EB5E25]'>
                        {formatPrice(summary.total).replace('đ', '')}<span className='underline'>đ</span>
                    </span>
                </div>

                {isCheckout ? (
                    <Button
                        type="button"
                        className='btn-hover-glow flex w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#EB5E25] h-[32px] md:h-[40px] px-4 text-xs font-normal text-[#FAFAFA] shadow-sm hover:bg-[#EB5E25]'
                        disabled={loading}
                        loading={loading}
                        onClick={onCheckout}
                    >
                        {paymentText}
                    </Button>
                ) : (
                    <Button
                        className='btn-hover-glow flex w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#EB5E25] h-[32px] md:h-[40px] py-2 text-xs font-normal text-[#FAFAFA] shadow-sm hover:bg-[#EB5E25]'
                        disabled={loading}
                        onClick={onCheckout}
                    >
                        {paymentText}
                    </Button>
                )}

                {(isCheckout && user) && (
                    <div className='flex justify-between'>
                        <h3 className='text-sm font-normal text-[#0A0A0A]'>
                            Điểm nhận được từ đơn hàng
                        </h3>

                        <div className='flex items-center gap-1'>
                            <Image
                                src={appImages.lllustrations}
                                alt='lllustrations'
                                width={16}
                                height={16}
                                className='w-4 h-4 shrink-0'
                            />
                            <p className='text-xs font-bold text-[#EB5E25] flex items-center gap-1'>
                                {earnedPoint}{' '}
                                <span className='text-sm font-normal text-[#737373]'>điểm</span>
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PaymentDetail