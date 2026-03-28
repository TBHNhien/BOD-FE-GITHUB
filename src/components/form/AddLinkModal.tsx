'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { appImages } from '@/constants/appInfo'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/redux/store/store'
import { addLink } from '@/redux/store/slices/auth/auth.action'
import { showCustomToast } from '../toast/CustomToast'
import { mapSocialChannelsToLinks } from '@/lib/mapSocialChannelsToLinks'

interface LinkItem {
  linkId: number;
  platform: string;
  url: string;
}

interface AddLinkModalProps {
    open: boolean
    platformName: string
    onConfirm: (links: LinkItem[]) => void;
    onClose: () => void
    validate?: (url: string) => string | null
}

export default function AddLinkModal(props: AddLinkModalProps) {
    const {
        open,
        platformName,
        onConfirm,
        onClose,
        validate
    } = props;
    const dispatch = useDispatch<AppDispatch>();
    const [url, setUrl] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false);

    const handleConfirm = async() => {
        setLoading(true)
        try {
            const trimmed = url.trim()
            if (!trimmed) {
                setError('Vui lòng nhập đường dẫn.')
                return
            }
            if (validate) {
                const err = validate(trimmed)
                if (err) {
                    setError(err)
                    return
                }
            }
            const res = await dispatch(addLink(platformName, trimmed));
            if(res?.socialChannels){
                const mappedLinks = mapSocialChannelsToLinks(res.socialChannels);
                console.log(mappedLinks)
                onClose();
                onConfirm(mappedLinks);
                showCustomToast({ message: "Thêm liên kết thành công", type: "success"})
            }
        } catch (error) {
            console.log(error)
        } finally {
            setUrl('')
            setError('')
            setLoading(false)
        }
    }

    const handleClose = () => {
        setUrl('')
        setError('')
        onClose()
    }

    useEffect(() => {
        if (!open) 
            return

        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                handleClose()
            }
        }

        document.addEventListener('keydown', handleEsc)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleEsc)
            document.body.style.overflow = ''
        }
    }, [open])

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/40 z-40 bg-[rgba(0,0,0,0.5)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={handleClose}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center px-[15px]"
                        initial={{ opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 12 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                    >
                        <div
                            className="w-full max-w-[425px] rounded-[16px] bg-white px-4 py-4 sm:px-6 sm:py-6 shadow-lg"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="space-y-4">
                                <h2 className="text-left text-lg font-semibold text-[#0A0A0A]">
                                    Thêm {platformName}
                                </h2>

                                <p className="text-sm text-[#737373]">
                                    Vui lòng nhập đường dẫn {platformName} mà bạn dùng để tham gia
                                    chương trình tiếp thị liên kết
                                </p>

                                <div>
                                    <div
                                        className={`flex items-center h-10 border rounded-lg px-3 transition-colors ${
                                        error
                                            ? 'border-red-500 bg-red-50'
                                            : 'border-gray-300 focus-within:border-[#EB5E25]'
                                        }`}
                                    >
                                        <Image
                                            src={appImages.LinkIcon}
                                            alt="link"
                                            width={16}
                                            height={16}
                                            className="w-4 h-4 mr-2 shrink-0 opacity-60"
                                        />
                                        <input
                                            type="text"
                                            value={url}
                                            onChange={(e) => {
                                                setUrl(e.target.value)
                                                if (error) setError('')
                                            }}
                                            placeholder={`Ví dụ https://www.${platformName.toLowerCase()}.com/mebifarm123`}
                                            className="flex-1 min-w-0 bg-transparent text-sm text-[#0A0A0A] outline-none"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') handleConfirm()
                                            }}
                                            autoFocus
                                        />
                                    </div>

                                    {error && (
                                        <span className="mt-1 block px-1 text-xs text-[#EB5E25]">
                                            {error}
                                        </span>
                                    )}
                                </div>

                                <div className="mt-2 flex justify-end gap-2 pt-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleClose}
                                        className="h-9 w-[58px] rounded-[8px] border-[#EB5E25] bg-transparent text-[#EB5E25] hover:text-[#EB5E25] transition-colors hover:bg-transparent btn-hover-glow"
                                    >
                                        Hủy
                                    </Button>

                                    <Button
                                        type="button"
                                        onClick={handleConfirm}
                                        loading={loading}
                                        className="h-9 rounded-[8px] bg-[#EB5E25] text-white hover:bg-[#EB5E25] btn-hover-glow"
                                    >
                                        Xác nhận
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}