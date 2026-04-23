'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { appImages } from '@/constants/appInfo'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/redux/store/store'
import { addLink } from '@/redux/store/slices/auth/auth.action'
import { showCustomToast } from '../toast/CustomToast'
import { mapSocialChannelsToLinks } from '@/lib/mapSocialChannelsToLinks'
import { createLinkSchema, getPlatformValidator } from '@/views/HomePageAffiliate/schemas'
import { X } from 'lucide-react'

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

    const platformValidator = getPlatformValidator(platformName);
    
    const combinedValidator = (url: string) => {
      if (platformValidator) {
        const platformError = platformValidator(url);
        if (platformError) return platformError;
      }
      if (validate) {
        return validate(url);
      }
      return null;
    };
    
    const linkSchema = createLinkSchema(combinedValidator)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        watch
    } = useForm({
        resolver: zodResolver(linkSchema),
        defaultValues: {
            url: ''
        }
    })

    const urlValue = watch('url')

    const onSubmit = async (data: any) => {
        try {
            const res = await dispatch(addLink(platformName, data.url));
            if(res?.socialChannels){
                const mappedLinks = mapSocialChannelsToLinks(res.socialChannels);
                handleClose();
                onConfirm(mappedLinks);
                showCustomToast({ message: "Thêm liên kết thành công", type: "success"})
            }
        } catch (error) {
            console.log(error)
            showCustomToast({ message: "Có lỗi xảy ra. Vui lòng thử lại.", type: "error"})
        }
    }

    const handleClose = () => {
        reset()
        onClose()
    }

    useEffect(() => {
        if (!open) {
            return
        }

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

    useEffect(() => {
        if (!open) {
            reset()
        }
    }, [open, reset])

    const getPlaceholder = (platformName: string): string => {
        const platform = platformName.toLowerCase();
        const hasAtSymbol = ['tiktok', 'youtube'].includes(platform);
        const pathPrefix = hasAtSymbol ? '/@' : '/';
        return `Ví dụ https://www.${platform}.com${pathPrefix}mebifarm123`;
    };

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
                            className="relative w-full max-w-[425px] rounded-[10px] bg-white px-4 py-4 sm:px-6 sm:py-6 shadow-lg"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <X size={16} className='absolute right-4 top-4 text-[#0A0A0A]' onClick={onClose}/>
                            <div className="space-y-4">
                                <h2 className="text-left text-lg font-bold text-[#0A0A0A]">
                                    Thêm {platformName}
                                </h2>

                                <p className="text-sm text-[#0A0A0A]">
                                    Vui lòng nhập đường dẫn {platformName} mà bạn dùng để tham gia
                                    chương trình tiếp thị liên kết
                                </p>

                                <div>
                                    <div
                                        className={`flex items-center h-10 border rounded-lg px-3 transition-colors ${
                                        errors.url
                                            ? 'border-[#DC2626]'
                                            : 'border-[#E5E5E5] focus-within:border-[#EB5E25]'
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
                                            {...register('url')}
                                            placeholder={getPlaceholder(platformName)}
                                            className="flex-1 min-w-0 bg-transparent text-sm text-[#0A0A0A] outline-none"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && !errors.url && urlValue) {
                                                    handleSubmit(onSubmit)()
                                                }
                                            }}
                                            autoFocus
                                        />
                                    </div>

                                    {errors.url && (
                                        <span className="text-[#DC2626] leading-5 font-normal text-sm">
                                            {errors.url.message}
                                        </span>
                                    )}
                                </div>

                                <div className="mt-2 flex justify-end gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleClose}
                                        disabled={isSubmitting}
                                        className="h-9 w-[58px] rounded-[8px] border-[#EB5E25] bg-transparent text-[#EB5E25] hover:text-[#EB5E25] transition-colors hover:bg-transparent btn-hover-glow disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Hủy
                                    </Button>

                                    <Button
                                        type="button"
                                        onClick={handleSubmit(onSubmit)}
                                        loading={isSubmitting}
                                        disabled={isSubmitting}
                                        className="h-9 rounded-[8px] bg-[#EB5E25] text-white hover:bg-[#EB5E25] btn-hover-glow disabled:opacity-50 disabled:cursor-not-allowed"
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