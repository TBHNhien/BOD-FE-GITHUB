'use client'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/helper'
import Link from 'next/link'
import React from 'react'

interface Props {
    paymentText: string,
    isCheckout?: boolean,
    loading?: boolean,
    onCheckout?: () => void;
    showDeliveryFee?: boolean;
    summary: {
        subtotal: number
        productDiscount?: number
        voucherDiscount?: number
        deliveryFee?: number
        total: number
    }
}

const PaymentDetail = (props: Props) => {
    const { summary, paymentText, isCheckout, loading, showDeliveryFee = true, onCheckout } = props;
    return (
        <div className='w-full rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]'>
            <div className='p-4 border-b'>
                <h3 className='text-base text-[#0A0A0A] font-bold'>Chi tiết thanh toán </h3>
            </div>
            <div className='px-4 py-3 flex flex-col gap-3'>
                <div className='flex justify-between'>
                    <h3 className='text-base font-normal text-[#737373]'>Tạm tính</h3>
                    <span className='text-base font-normal text-[#0A0A0A]'>{formatPrice(summary.subtotal)}</span>
                </div>
                {!!summary.productDiscount && summary.productDiscount > 0 && !isCheckout && (
                    <div className='flex justify-between'>
                        <h3 className='text-base font-normal text-[#737373]'>Giảm giá sản phẩm</h3>
                        <span className='text-base font-normal text-[#16A34A]'>
                            -{formatPrice(summary.productDiscount)}
                        </span>
                    </div>
                )}
                {summary.deliveryFee !== 0 && showDeliveryFee && (
                    <div className='flex justify-between border-b pb-3'>
                        <h3 className='text-base font-normal text-[#737373]'>Phí vận chuyển</h3>
                        <span className='text-base font-normal text-[#0A0A0A]'>{formatPrice(summary.deliveryFee)}</span>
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
                <div className='flex justify-between'>
                    <h3 className='text-base font-normal text-[#0A0A0A]'>Tổng tiền</h3>
                    <span className='text-base font-bold text-[#EB5E25]'>{formatPrice(summary.total)}</span>
                </div>
                {
                    isCheckout ? (
                        <Button 
                            className='w-full py-2 btn-hover-glow px-4 flex items-center bg-[#EB5E25] hover:bg-[#EB5E25] justify-center rounded-[8px] text-[#FAFAFA] text-sm font-normal cursor-pointer'
                            disabled={loading}
                            loading={loading}
                            onClick={onCheckout}
                        >
                            {paymentText}
                        </Button>
                    ) : (
                        <Button 
                            className='w-full py-2 btn-hover-glow flex items-center bg-[#EB5E25] hover:bg-[#EB5E25] justify-center rounded-[8px] text-[#FAFAFA] text-sm font-normal cursor-pointer'
                            disabled={loading}
                        >
                            <Link href={'/checkout'} className='w-full'>{paymentText}</Link>
                        </Button>
                    )
                }
            </div>
        </div>
    )
}

export default PaymentDetail