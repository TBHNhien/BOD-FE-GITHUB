'use client'

import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  isOpen: boolean
  onClose: () => void
}
export default function Transport(props: Props) {
    const {isOpen, onClose} = props;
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
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative w-[90%] rounded-[8px] bg-white p-6 md:w-[425px] h-[288px]">
                            <button
                                className="absolute right-4 top-4 h-4 w-4 text-gray-600"
                                onClick={onClose}
                            >
                                ✕
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
