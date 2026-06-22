'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { addLinkUrlSchema } from '@/views/HomePageAffiliate/schemas'
import { appImages } from '@/constants/appInfo'

interface AddLinkModalProps {
    open: boolean
    platformName: string
    existingUrls: string[]
    onConfirm: (url: string) => void
    onClose: () => void
}

export default function AddLinkModal({
    open,
    platformName,
    existingUrls,
    onConfirm,
    onClose,
}: AddLinkModalProps) {
    const [url, setUrl] = useState('')
    const [error, setError] = useState('')

    const validate = (value: string): string | null => {
        const result = addLinkUrlSchema.safeParse(value)
        if (!result.success) {
            return result.error.errors[0].message
        }
        if (existingUrls.some((u) => u.toLowerCase() === value.toLowerCase())) {
            return 'Đường dẫn này đã tồn tại trong danh sách.'
        }
        return null
    }

    const handleConfirm = () => {
        const trimmed = url.trim()
        const err = validate(trimmed)
        if (err) {
            setError(err)
            return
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
            <DialogContent className="w-[calc(100vw-30px)] max-w-[425px] rounded-2xl border-0 px-4 py-4 sm:px-6 sm:py-6 shadow-lg ">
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
                                className="flex-1 text-[#737373] text-sm outline-none bg-transparent"
                                onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
                                autoFocus
                            />
                        </div>
                        {error && (
                            <span className="text-[#EB5E25] text-xs mt-1 block">{error}</span>
                        )}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            className="!w-[58px] !h-9 border-[#EB5E25] text-[#EB5E25] hover:bg-[#EB5E25] rounded-[8px]"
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
