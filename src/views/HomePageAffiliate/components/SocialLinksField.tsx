"use client";

import React, { useEffect, useState } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { AffiliateFormValues } from '../types/types';
import { showCustomToast } from '@/components/toast/CustomToast';
import { PLATFORMS } from '../contants/platforms';
import PlatformLinkItem from '@/components/form/PlatformLinkItem';
import { addLinkUrlSchema } from '@/views/HomePageAffiliate/schemas';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store/store';
import { deleteLink, getProfileCollaborators } from '@/redux/store/slices/auth/auth.action';
import { mapSocialChannelsToLinks } from '@/lib/mapSocialChannelsToLinks';

export default function SocialLinksField() {
    const dispatch = useDispatch<AppDispatch>();
    const { control, register, formState: { errors, isSubmitting } } = useFormContext<AffiliateFormValues>();
    const { fields, append, remove, replace } = useFieldArray({
        control,
        name: 'links',
    });

    useEffect(() => {
        const fetchProfileCollaborator = async() => {
            try {
                const res = await dispatch(getProfileCollaborators());
                const mappedLinks = mapSocialChannelsToLinks(res.socialChannels);
                replace(mappedLinks);
            } catch (error) {
                console.log(error)
            }
        }
        fetchProfileCollaborator();
    }, [])

    const isGlobalMaxLinks = fields.length >= 4;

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

    const handleRemove = async (index: number, id?: number) => {
        try {
            if (id) {
                await dispatch(deleteLink(id)); 
            }
            remove(index);
            showCustomToast({
                message: 'Xóa liên kết thành công.',
                type: 'success',
            });
        } catch (error) {
            showCustomToast({
                message: 'Xoá liên kết thất bại',
                type: 'error',
            });
        }
    };

    return (
        <>
            <div className="space-y-0">
                {PLATFORMS.map((platform) => {
                    const platformFields = fields.map((f, i) => ({ ...f, originalIndex: i })).filter(f => (f as any).platform === platform.id);
                    const isPlatformMax = platformFields.length >= 1 || isGlobalMaxLinks;

                    return (
                        <PlatformLinkItem
                            key={platform.id}
                            icon={platform.icon}
                            name={platform.name}
                            isMaxLinks={isPlatformMax}
                            onMaxLinksReached={() => showCustomToast({ 
                                message: isGlobalMaxLinks 
                                    ? 'Chỉ được thêm tối đa 4 liên kết' 
                                    : 'Mỗi nền tảng chỉ được thêm tối đa 1 liên kết', 
                                type: 'error' 
                            })}
                            onAdd={(mappedLinks) => replace(mappedLinks)}
                            validate={validateLink}
                            disabled={isSubmitting}
                        >

                            {platformFields.length > 0 && (
                                <div className="space-y-3 mt-3">
                                    {platformFields.map((field) => {
                                        const index = field.originalIndex;
                                        const error = (errors?.links as any)?.[index]?.url?.message;
                                        const linkUrl = (field as any).url;
                                        const linkId = (field as any).linkId;

                                        return (
                                            <div key={field.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                                                <Image src={appImages.checked.src} alt="check" width={20} height={20} className="w-5 h-5 flex-shrink-0" />
                                                <a
                                                    href={linkUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 text-sm font-medium underline hover:opacity-85 text-[#3B82F6] hover:underline truncate"
                                                >
                                                    {linkUrl}
                                                </a>
                                                <input type="hidden" {...register(`links.${index}.url` as const)} />
                                                <button
                                                    type="button"
                                                    disabled={isSubmitting}
                                                    onClick={() => handleRemove(index, linkId)}
                                                    className="flex-shrink-0 p-1 rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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
