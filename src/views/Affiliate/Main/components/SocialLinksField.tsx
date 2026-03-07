"use client";

import React, { useState } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { AffiliateFormValues } from '../../types';
import AddLinkModal from './comon/AddLinkModal';
import { showMaxLinksToast } from '@/components/toast/CustomToast';

const PLATFORMS = [
    {
        id: 'facebook',
        name: 'Facebook',
        color: '#1877F2',
        icon: (
            <Image src={appImages.iconFacebook.src} alt="plus" width={24} height={24} />
        )
    },
    {
        id: 'youtube',
        name: 'Youtube',
        color: '#FF0000',
        icon: (
            <Image src={appImages.iconYoutube.src} alt="plus" width={24} height={24} />
        )
    },
    {
        id: 'instagram',
        name: 'Instagram',
        color: '#E4405F',
        icon: (
            <Image src={appImages.iconInstagram.src} alt="plus" width={24} height={24} />
        )
    },
    {
        id: 'x',
        name: 'X',
        color: '#000000',
        icon: (
            <Image src={appImages.iconXsocial.src} alt="plus" width={24} height={24} />
        )
    },
    {
        id: 'tiktok',
        name: 'Tiktok',
        color: '#000000',
        icon: (
            <Image src={appImages.iconTiktok.src} alt="plus" width={24} height={24} />
        )
    },
    {
        id: 'other',
        name: 'Nền tảng khác',
        color: '#6B7280',
        icon: (
            <Image src={appImages.iconGlobe.src} alt="plus" width={24} height={24} />
        )
    }
];

export default function SocialLinksField() {
    const { control, register, formState: { errors } } = useFormContext<AffiliateFormValues>();
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'links',
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPlatform, setSelectedPlatform] = useState<{ id: string; name: string } | null>(null);

    const isMaxLinks = fields.length >= 10;

    const handleOpenModal = (platform: { id: string; name: string }) => {
        if (isMaxLinks) {
            showMaxLinksToast();
            return;
        }
        setSelectedPlatform(platform);
        setModalOpen(true);
    };

    const handleConfirmLink = (url: string) => {
        if (selectedPlatform) {
            append({ platform: selectedPlatform.id, url });
        }
        setModalOpen(false);
        setSelectedPlatform(null);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setSelectedPlatform(null);
    };

    return (
        <>
            <div className="space-y-0">
                {PLATFORMS.map((platform) => {
                    const platformFields = fields.map((f, i) => ({ ...f, originalIndex: i })).filter(f => (f as any).platform === platform.id);

                    return (
                        <div key={platform.id} className="border-b border-gray-100 last:border-b-0 py-3.5">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                                        {platform.icon}
                                    </div>
                                    <span className="font-medium text-xs sm:text-sm text-gray-700">{platform.name}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleOpenModal(platform)}
                                    className="text-[#EB5E25] text-sm sm:text-sm font-medium hover:opacity-80 flex items-center gap-1"
                                >
                                    <Image
                                        src={appImages.iconPlus.src}
                                        alt="plus"
                                        width={16}
                                        height={16}
                                        className="!w-4 !h-4"
                                        style={{ filter: 'brightness(0) saturate(100%) invert(39%) sepia(74%) saturate(2264%) hue-rotate(8deg) brightness(98%) contrast(88%)' }}
                                    /> Thêm liên kết
                                </button>
                            </div>

                            {platformFields.length > 0 && (
                                <div className="space-y-3 mt-3">
                                    {platformFields.map((field) => {
                                        const index = field.originalIndex;
                                        const error = (errors?.links as any)?.[index]?.url?.message;
                                        const linkUrl = (field as any).url;

                                        return (
                                            <div key={field.id} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                </svg>
                                                <a
                                                    href={linkUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 text-sm text-[#3B82F6] hover:underline truncate"
                                                >
                                                    {linkUrl}
                                                </a>
                                                <input type="hidden" {...register(`links.${index}.url` as const)} />
                                                <button
                                                    type="button"
                                                    onClick={() => remove(index)}
                                                    className="flex-shrink-0 p-1 hover:bg-gray-200 rounded-md transition-colors"
                                                >
                                                    <svg className="w-5 h-5 text-gray-400 hover:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                    </svg>
                                                </button>
                                                {error && <span className="text-[#EB5E25] text-xs">{error}</span>}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <AddLinkModal
                open={modalOpen}
                platformName={selectedPlatform?.name ?? ''}
                existingUrls={fields.map((f) => (f as any).url || '')}
                onConfirm={handleConfirmLink}
                onClose={handleCloseModal}
            />
        </>
    );
}
