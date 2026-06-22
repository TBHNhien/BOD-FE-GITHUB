'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '../ui/button'
import { Loader } from '../loading/loading'

interface Props {
  isOpen: boolean
  onClose: () => void
  onPayment: () => void
  loading?: boolean
  urlLink: string
}

export default function PaymentModal(props: Props) {
    const { isOpen, onClose, onPayment, loading, urlLink } = props
    const [imageLoaded, setImageLoaded] = useState(false)
    const isWaitingImage = !urlLink || !imageLoaded

    useEffect(() => {
        if (!isOpen) {
            setImageLoaded(false)
            return
        }

        if (!urlLink) {
            setImageLoaded(false)
            return
        }

        setImageLoaded(false)

        const img = new Image()
        img.src = urlLink

        img.onload = () => {
            setImageLoaded(true)
        }

        img.onerror = () => {
            setImageLoaded(false)
        }
    }, [isOpen, urlLink])

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)] backdrop-blur-[6px]"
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
                        <div className="relative flex min-h-[500px] w-[90%] flex-col rounded-[8px] bg-white p-6 md:w-[500px]">
                            <button
                                className="absolute right-4 top-4 z-20 h-6 w-6 text-gray-600"
                                onClick={onClose}
                                type="button"
                            >
                                ✕
                            </button>

                            <div className="relative flex flex-1 items-center justify-center">
                                {isWaitingImage && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center">
                                        <Loader />
                                    </div>
                                )}

                                <img
                                    src={urlLink}
                                    alt="QR-Code"
                                    className={`max-h-[420px] w-full object-contain transition-opacity duration-300 ${
                                        imageLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                    onLoad={() => setImageLoaded(true)}
                                    onError={() => setImageLoaded(false)}
                                />
                            </div>

                            <Button
                                loading={loading}
                                disabled={loading}
                                onClick={onPayment}
                                className="btn-hover-glow mt-4 flex w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#EB5E25] py-2 text-sm font-normal text-[#FAFAFA] hover:bg-[#EB5E25]"
                            >
                                Hoàn Tất Thanh Toán
                            </Button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}