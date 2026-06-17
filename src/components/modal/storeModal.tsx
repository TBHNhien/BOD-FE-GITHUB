'use client'
import { appImages } from '@/constants/appInfo'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { Separator } from '@/components/ui/separator'

interface Props {
  isOpen: boolean
  onClose: () => void
  onChooseTime: () => void
  storeName: string
  openTime: string
  closeTime: string
}

export default function StoreModal(props: Props) {
    const { isOpen, onClose, onChooseTime, storeName, openTime, closeTime } = props;

    const formatTime = (time?: string) => {
        if (!time) return ''
        return time.slice(0, 5)
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="bg-black/40 fixed inset-0 z-[100] bg-[rgba(0,0,0,0.5)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed inset-0 z-[110] flex items-center justify-center"
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                    >
                        <div className="relative bg-white rounded-[8px] w-[90%] md:w-[450px] p-6">
                            <button
                                className="absolute right-4 top-4 text-gray-600 w-4 h-4"
                                onClick={onClose}
                            >
                                ✕
                            </button>
                            <div className="flex justify-center">
                                <Image
                                    src={appImages.logoMebiFarm}
                                    alt="Mebi Farm"
                                    width={64}
                                    height={64}
                                />
                            </div>

                            <Separator className="my-4 h-[2px]" />

                            <h2 className="text-center text-lg font-bold mb-4 leading-7 text-[#0A0A0A]">
                               Cửa hàng hiện đang ngoài giờ phục vụ
                            </h2>

                            <p className="text-center text-sm text-[#737373] mb-4 leading-5">
                                Cửa hàng {storeName || 'Mebifarm'} nhận đơn từ {formatTime(openTime)} - {formatTime(closeTime)} hằng ngày.
                                 <br /> Vui lòng chọn khung giờ giao hàng trong thời gian hoạt động để hoàn tất đặt hàng.
                            </p>

                            <button
                                type="button"
                                onClick={onChooseTime}
                                className="w-full h-8 md:h-10 bg-[#EB5E25] hover:bg-[#EB5E25] cursor-pointer hover:opacity-85 text-[#FAFAFA] font-medium text-xs md:text-sm rounded-[8px] transition"
                            >
                                Chọn giờ giao hàng
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
