"use client";

import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { AffiliateFormValues } from '../types/types';
import { showCustomToast } from '@/components/toast/CustomToast';
import { PLATFORMS } from '../contants/platforms';
import PlatformLinkItem from '@/components/form/PlatformLinkItem';
import { addLinkUrlSchema } from '@/views/HomePageAffiliate/schemas';

export default function SocialLinksField() {
    const { control, register, formState: { errors } } = useFormContext<AffiliateFormValues>();
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'links',
    });

    const isMaxLinks = fields.length >= 10;

    const validateLink = (url: string): string | null => {
        const result = addLinkUrlSchema.safeParse(url);
        if (!result.success) {
            return result.error.errors[0].message;
        }
        if (fields.some((f: any) => f.url.toLowerCase() === url.toLowerCase())) {
            return 'Đường dẫn này đã tồn tại trong danh sách.';
        }
        return null;
    };

    return (
        <>
            <div className="space-y-0">
                {PLATFORMS.map((platform) => {
                    const platformFields = fields.map((f, i) => ({ ...f, originalIndex: i })).filter(f => (f as any).platform === platform.id);

                    return (
                        <PlatformLinkItem
                            key={platform.id}
                            icon={platform.icon}
                            name={platform.name}
                            isMaxLinks={isMaxLinks}
                            onMaxLinksReached={() => showCustomToast({ message: 'Chỉ được thêm đối đa 10 liên kết', type: 'error' })}
                            onAdd={(url) => append({ platform: platform.id, url })}
                            validate={validateLink}
                        >

                            {platformFields.length > 0 && (
                                <div className="space-y-3 mt-3">
                                    {platformFields.map((field) => {
                                        const index = field.originalIndex;
                                        const error = (errors?.links as any)?.[index]?.url?.message;
                                        const linkUrl = (field as any).url;

                                        return (
                                            <div key={field.id} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                                                <Image src={appImages.iconCheck.src} alt="check" width={20} height={20} className="w-5 h-5 flex-shrink-0" style={{ filter: 'brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(2476%) hue-rotate(86deg) brightness(118%) contrast(119%)' }} />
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
                                                    <Image
                                                        src={appImages.iconTrash.src}
                                                        alt="delete"
                                                        width={20}
                                                        height={20}
                                                        className="w-5 h-5 text-gray-400 hover:text-red-500"
                                                    />
                                                </button>
                                                {error && <span className="text-[#EB5E25] text-xs">{error}</span>}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </PlatformLinkItem>
                    );
                })}
            </div>
        </>
    );
}
