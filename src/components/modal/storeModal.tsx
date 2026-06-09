'use client'
import { AnimatePresence, motion } from 'framer-motion'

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
                        className="bg-black/40 fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                    >
                        <div className="w-full max-w-[90%] md:max-w-[550px] overflow-hidden rounded-[20px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
                            <div className="px-6 pb-6 pt-8 text-center">
                                <h2 className="text-[24px] font-bold leading-[1.35] text-[#161A20] md:text-[28px]">
                                   Cửa hàng hiện đang ngoài giờ phục vụ
                                </h2>

                                <p className="mt-3 text-[15px] leading-6 text-[#6B7280]">
                                    Cửa hàng {storeName || 'Mebifarm'} nhận đơn từ {formatTime(openTime)} - {formatTime(closeTime)} hằng ngày. Vui lòng chọn khung giờ giao hàng trong thời gian hoạt động để hoàn tất đặt hàng.
                                </p>
                            </div>

                            <div className="border-t w-full border-[#E5E7EB]">
                                <button
                                    type="button"
                                    onClick={onChooseTime}
                                    className="w-full h-[58px] bg-[#EB5E25] text-[17px] font-bold text-white transition hover:opacity-85"
                                >
                                    Chọn giờ giao hàng
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
