'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { appImages } from '@/constants/appInfo'

interface AddLinkModalProps {
    open: boolean
    platformName: string
    onConfirm: (url: string) => void
    onClose: () => void
    validate?: (url: string) => string | null
}

export default function AddLinkModal({
    open,
    platformName,
    onConfirm,
    onClose,
    validate
}: AddLinkModalProps) {
    const [url, setUrl] = useState('')
    const [error, setError] = useState('')

    const handleConfirm = () => {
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

        onConfirm(trimmed)
        setUrl('')
        setError('')
    }

    const handleClose = () => {
        setUrl('')
        setError('')
        onClose()
    }

    return (
        <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
            <DialogContent className="w-[calc(100vw-30px)] max-w-[425px] rounded-[16px] border-0 px-4 py-4 sm:px-6 sm:py-6 shadow-lg bg-white">
                <div className="space-y-4">
                    <h2 className="text-left text-lg font-semibold text-[#0A0A0A]">
                        Thêm {platformName}
                    </h2>

                    <p className="text-sm text-[#737373]">
                        Vui lòng nhập đường dẫn {platformName} mà bạn dùng để tham gia chương trình tiếp thị liên kết
                    </p>

                    <div>
                        <div className={`flex items-center !h-10 border rounded-lg px-3 transition-colors ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 focus-within:border-[#EB5E25]'}`}>
                            <Image src={appImages.LinkIcon.src} alt="link" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-60" />
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => {
                                    setUrl(e.target.value)
                                    if (error) setError('')
                                }}
                                placeholder="Ví dụ Http:/www.youtube.com/mebifarm123"
                                className="flex-1 text-[#0A0A0A] text-sm outline-none bg-transparent min-w-0"
                                onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
                                autoFocus
                            />
                        </div>
                        {error && (
                            <span className="text-[#EB5E25] text-xs mt-1 block px-1">{error}</span>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 mt-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            className="!w-[58px] !h-9 border-[#EB5E25] text-[#EB5E25] hover:bg-[#EB5E25] hover:text-white rounded-[8px] bg-transparent transition-colors"
                        >
                            Hủy
                        </Button>
                        <Button
                            type="button"
                            onClick={handleConfirm}
                            className="!w-[91px] !h-9 bg-[#EB5E25] hover:bg-[#d4521f] text-white rounded-[8px]"
                        >
                            Xác nhận
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
