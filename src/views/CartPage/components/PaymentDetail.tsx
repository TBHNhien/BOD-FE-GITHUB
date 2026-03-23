'use client'
import { formatPrice } from '@/lib/helper'
import Link from 'next/link'
import React from 'react'

interface Props {
    paymentText: string,
    isCheckout?: boolean,
    summary: {
        subtotal: number
        discount: number
        total: number
    }
}

const PaymentDetail = (props: Props) => {
    const { summary, paymentText, isCheckout } = props;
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
                <div className='flex justify-between border-b pb-3'>
                    <h3 className='text-base font-normal text-[#737373]'>Giảm giá sản phẩm</h3>
                    <span className='text-base font-normal text-[#16A34A]'>-{formatPrice(summary.discount)}</span>
                </div>
                <div className='flex justify-between'>
                    <h3 className='text-base font-normal text-[#0A0A0A]'>Tổng tiền</h3>
                    <span className='text-base font-bold text-[#EB5E25]'>{formatPrice(summary.total)}</span>
                </div>
                {
                    isCheckout ? (
                        <button className='w-full py-2 px-4 flex items-center bg-[#EB5E25] justify-center rounded-[8px] text-[#FAFAFA] text-sm font-normal cursor-pointer hover:opacity-85'>
                            {paymentText}
                        </button>
                    ) : (
                        <Link 
                            href={'/checkout'}
                            className='w-full py-2 px-4 flex items-center bg-[#EB5E25] justify-center rounded-[8px] text-[#FAFAFA] text-sm font-normal cursor-pointer hover:opacity-85'
                        >
                            {paymentText}
                        </Link>
                    )
                }
            </div>
        </div>
    )
}

export default PaymentDetail