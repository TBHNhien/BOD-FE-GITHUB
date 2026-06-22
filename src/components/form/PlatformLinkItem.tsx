'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import AddLinkModal from './AddLinkModal'

type LinkItem = {
    linkId: number
    platform: string
    url: string
}

interface PlatformLinkItemProps {
    icon: React.ReactNode
    name: string
    onAdd: (links: LinkItem[]) => void
    validate?: (url: string) => string | null
    children?: React.ReactNode
    isMaxLinks?: boolean
    onMaxLinksReached?: () => void
    disabled?: boolean
}

export default function PlatformLinkItem({
    icon,
    name,
    onAdd,
    validate,
    children,
    isMaxLinks,
    onMaxLinksReached,
    disabled,
}: PlatformLinkItemProps) {
    const [modalOpen, setModalOpen] = useState(false)

    const handleAddClick = () => {
        if (disabled) return
        if (isMaxLinks && onMaxLinksReached) {
            onMaxLinksReached()
            return
        }
        setModalOpen(true)
    }

    const handleConfirm = (links: LinkItem[]) => {
        onAdd(links)
        setModalOpen(false)
    }

    return (
        <div className="border-b border-gray-100 last:border-b-0 py-3.5">
            <div className="flex justify-between items-center text-[#0A0A0A]">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                        {icon}
                    </div>
                    <span className="font-medium text-xs sm:text-sm text-[#0A0A0A] sm:block shrink-0">
                        {name}
                    </span>
                </div>

                <button
                    type="button"
                    disabled={isMaxLinks || disabled}
                    onClick={handleAddClick}
                    className={`flex items-center gap-1 text-sm font-medium shrink-0 transition-opacity duration-200
                        ${(isMaxLinks || disabled) 
                            ? 'text-[#EB5E25] opacity-45 cursor-not-allowed' 
                            : 'text-[#EB5E25] hover:opacity-80'
                        }`}
                >
                    <Image
                        src={appImages.iconPlus.src}
                        alt="plus"
                        width={16}
                        height={16}
                        className="!w-4 !h-4"
                        style={{
                            filter:
                                'brightness(0) saturate(100%) invert(39%) sepia(74%) saturate(2264%) hue-rotate(8deg) brightness(98%) contrast(88%)',
                        }}
                    />
                    Thêm liên kết
                </button>
            </div>

            {children}

            <AddLinkModal
                open={modalOpen}
                platformName={name}
                onConfirm={handleConfirm}
                onClose={() => setModalOpen(false)}
                validate={validate}
            />
        </div>
    )
}