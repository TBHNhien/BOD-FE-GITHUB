'use client'

import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  isOpen: boolean
  onClose: () => void
  onBack: () => void
}

export default function VoucherDetailModal(props: Props) {
    const { isOpen, onClose, onBack } = props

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
                            className="relative flex h-[90vh] w-full max-w-[527px] flex-col overflow-hidden rounded-[8px] bg-white"
                            initial={{ opacity: 0, scale: 0.95, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: 12 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center text-gray-600"
                                onClick={onClose}
                            >
                                ✕
                            </button>
                            <div className="flex items-center gap-3 px-4 pt-6 pb-4 md:px-6">
                                <button
                                    type="button"
                                    onClick={onBack}
                                    className="flex h-8 w-8 items-center justify-center"
                                >
                                <span className="text-[28px] leading-none text-[#0A0A0A]">‹</span>
                                </button>
                                    <h3 className="text-xl font-bold text-[#0A0A0A]">
                                    Chi tiết khuyến mãi
                                </h3>
                            </div>
                            <div className="h-[16px] w-full bg-[#FFF8F5]" />
                            <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6">
                                <div className="text-base text-[#0A0A0A]">
                                    Coming soon
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}