'use client'

import { Coupon } from '@/interface/coupon'
import { formatDate, formatDateTime, formatPrice, formatTime, getDiscountLabel } from '@/lib/helper'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '../ui/button'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { Check, ChevronLeft, Copy } from 'lucide-react'
import { useState } from 'react'
import { showCustomToast } from '../toast/CustomToast'
import VoucherCard from '@/views/Account/components/Voucher/components/VoucherCard'

interface Props {
  data: Coupon | null | undefined
  isOpen: boolean
  onClose: () => void
  onBack: () => void
}

export default function VoucherDetailModal(props: Props) {
    const { isOpen, onClose, onBack, data } = props
    const [isCopied, setIsCopied] = useState(false) 

    const handleCopyCode = async () => {
        if (!data?.code) return;
        try {
            await navigator.clipboard.writeText(data?.code);
            setIsCopied(true); 
            
            showCustomToast({
                message: "Đã sao chép mã thành công",
                type: "success",
            });

            setTimeout(() => {
                setIsCopied(false);
            }, 2000);
        } catch (err) {
            showCustomToast({
                message: "Sao chép thất bại",
                type: "error",
            });
        }
    }


    return (
        <AnimatePresence>
            `{isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="relative flex h-fit w-full max-w-[527px] flex-col overflow-hidden rounded-[8px] bg-white"
                            initial={{ opacity: 0, scale: 0.95, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: 12 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-3 px-4 pt-4 pb-0">
                                <ChevronLeft 
                                    size={20}
                                    onClick={onBack} 
                                    className='cursor-pointer'                              
                                />
                                <h3 className="md:text-base md:leading-6 font-bold text-[#0A0A0A]">
                                    Chi tiết khuyến mãi
                                </h3>

                            </div>
                            <div className="flex-1 overflow-y-auto p-4">
                                <div className="flex flex-col md:gap-6 gap-4">
                                    <VoucherCard
                                        data={data}
                                    />
                                    <div className='flex flex-col gap-4 md:p-0 p-4'>
                                        <div className='flex flex-col gap-4'>
                                            <div className='flex flex-col gap-1 md:gap-2 md:text-base md:leading-6 text-sm leading-5'>
                                                <h3 className='font-bold'>Mã giảm giá</h3>
                                                <div className='flex gap-2 items-center md:text-sm md:leading-6 text-xs leading-5'>
                                                    <p>{data?.code}</p>
                                                    {isCopied ? (
                                                        <Check 
                                                            size={16} 
                                                            className='text-green-500'
                                                        />
                                                    ) : (
                                                        <Copy 
                                                            size={16} 
                                                            className='text-[#737373] cursor-pointer hover:text-black'
                                                            onClick={handleCopyCode}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className='flex flex-col gap-4'>
                                            <div className='flex flex-col gap-1 md:gap-2 md:text-base md:leading-6 text-sm leading-5'>
                                                <h3 className='font-bold'>Hạn sử dụng mã giảm giá</h3>
                                                <div className='flex gap-1 md:text-sm md:leading-6 text-xs leading-5'>
                                                    <span>{formatDateTime(data?.from)}</span>
                                                    <span>-</span>
                                                    <span>{formatDateTime(data?.to)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-4'>
                                            <div className='flex flex-col gap-1 md:gap-2 md:text-base md:leading-6 text-sm leading-5'>
                                                <h3 className='font-bold'>Điều kiện</h3>
                                                <ul className='list-disc pl-6'>  
                                                    {data?.description && (
                                                        <li className='mt-1'>{data?.description}</li>
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}