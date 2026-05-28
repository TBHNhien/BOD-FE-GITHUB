'use client'
import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  isOpen: boolean
  onClose: () => void
  onBack: () => void
  isUser?: boolean
}

export default function DirectModal(props: Props) {
    const {isOpen, isUser, onClose, onBack} = props;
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
                        <div className="w-full max-w-[90%] md:max-w-[450px] overflow-hidden rounded-[20px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
                            <div className="px-6 pb-6 pt-8 text-center">
                                <h2 className="text-[24px] font-bold leading-[1.35] text-[#161A20] md:text-[28px]">
                                    Đơn hàng chưa thanh toán
                                </h2>

                                <p className="mt-3 text-[15px] leading-6 text-[#6B7280]">
                                    {isUser ? 'Đơn hàng sẽ được lưu ở trạng thái chờ thanh toán. Bạn vẫn có thể thanh toán lại sau trong mục đơn hàng.'
                                        : 'Nếu thoát khỏi màn hình này, đơn hàng có thể hết hạn và bạn sẽ cần tạo lại đơn hàng mới.'}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 border-t border-[#E5E7EB]">
                                <button
                                    type="button"
                                    onClick={onBack}
                                    className="h-[58px] bg-[#F1F3F6] text-[17px] font-semibold text-[#6B7280] transition hover:bg-[#E5E7EB]"
                                >
                                    Thoát đơn hàng
                                </button>

                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="h-[58px] bg-[#EB5E25] text-[17px] font-bold text-white transition hover:opacity-85"
                                >
                                    Quay lại thanh toán
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
