'use client';
import orderApi from '@/actions/order';
import { showCustomToast } from '@/components/toast/CustomToast';
import { appImages } from '@/constants/appInfo';
import { OrderDetailInterface } from '@/interface/order';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'

interface Props{
    orderCode: string
}

const OrderDetail = (props: Props) => {
    const { orderCode } = props;
    const [order, setOrder] = useState<OrderDetailInterface | undefined>(undefined)
    const [loading, setLoading] = useState(false);
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(orderCode);

            showCustomToast({
                message: 'Đã copy mã đơn hàng',
                type: 'success',
            });
        } catch (error) {
            showCustomToast({
                message: 'Copy thất bại',
                type: 'error',
            });
        }
    };

    useEffect(() => {
       const getOrderDetail = async() => {
            try {
                if(!orderCode)
                    return;

                try {
                    setLoading(true)
                    const res = await orderApi.orderDetail(orderCode);
                    setOrder(res.data);
                } catch (error) {
                    console.log(error)
                } finally {
                    setLoading(false)
                }
            } catch (error) {
                console.log(error)
            }
       }
       getOrderDetail()
    }, [orderCode])

    if(loading) 
        return <p>Đang tải...</p>

    return (
        <div className='w-full border flex flex-col border-blue-500 min-h-[100vh]'>

            <div className='w-full p-4 flex justify-between border-b border-[#E5E5E5]'>
                <div className='flex items-center gap-5'>
                    <div className='w-6 h-6'>
                        <Image 
                            src={appImages.backButton}
                            alt='icon-back'
                        />
                    </div>
                    <p className='font-bold text-base text-[#0A0A0A]'>Chi tiết đơn hàng</p>
                </div>
                <div className='flex items-center gap-3'>
                    <div className='w-5 h-5'>
                        <Image 
                            src={appImages.iconCalendarCart}
                            alt='icon-calendar'
                        />
                    </div>
                    <span className='text-lg font-normal text-[#737373]'>17/02/2025</span>
                    <span className='text-[#D4D4D8]'>|</span>
                    <span className='text-lg font-normal text-[#EB5E25]'>{orderCode}</span>
                    <div className='w-5 h-5 cursor-pointer' onClick={handleCopy}>
                        <Image 
                            src={appImages.iconCopy}
                            alt='icon-calendar'
                        />
                    </div>
                </div>
            </div>

            <div className='w-full h-[140px] border border-blue-500'>

            </div>

            <div className='w-full flex gap-4 p-4 justify-between h-[233px]'>
                <div className='w-[50%] rounded-[12px] p-5 flex flex-col justify-between border border-[#E5E5E5] h-full'>
                    <h3 className='font-bold text-lg text-[#0A0A0A]'>Thông tin khách hàng</h3>
                    <div className='flex ml-1 items-center gap-3'>
                        <div className='w-5 h-5'>
                            <Image 
                                src={appImages.userCart}
                                alt='icon-calendar'
                            />
                        </div>
                        <p>Nguyễn Hoàng Tâm</p>
                    </div>
                    <div className='flex ml-1 items-center gap-3'>
                        <div className='w-5 h-5'>
                            <Image 
                                src={appImages.phoneCart}
                                alt='icon-calendar'
                            />
                        </div>
                        <p>(+84) 0123 456 789</p>
                    </div>
                    <div className='flex ml-1 items-center gap-3'>
                        <div className='w-5 h-5'>
                            <Image 
                                src={appImages.mapCart}
                                alt='icon-calendar'
                            />
                        </div>
                        <p>123 Nguyễn Thị Minh Khai, Phường Bàn Cờ, TP. Hồ Chí Minh</p>
                    </div>
                </div>
                <div className='w-[50%] h-full rounded-[12px] border border-[#E5E5E5]'>

                </div>
            </div>
        </div>
    )
}

export default OrderDetail