'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { AnimatePresence, motion } from 'framer-motion';
import { AFFILIATE_MODAL_CLOSED, POPUP_AFFILIATE } from '@/constants/type';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { setAffiliateModalClosed } from '@/redux/store/slices/auth/authSlice.reducer';
import { useRouter } from 'next/navigation';
import { COLLABORATOR_STATUS } from '@/constants/account.constant';
import { ROUTE_PATHS } from '@/constants/route-paths';

export default function AffiliateModal() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const dispatch = useDispatch();
    
    const user = useSelector((state: RootState) => state.auth.user);
    const affiliateStatus = useSelector((state: RootState) => state.auth.affiliate?.status);

    useEffect(() => {
        if (typeof window === 'undefined') 
            return;

        if (!user || affiliateStatus !== COLLABORATOR_STATUS.ACTIVE)
            return;

        const hasSeenPopup = window.sessionStorage.getItem(POPUP_AFFILIATE) === 'true';
        if (hasSeenPopup) 
            return;

        window.sessionStorage.setItem(POPUP_AFFILIATE, 'true');
        
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1000);

        return () => clearTimeout(timer);
    }, [user, affiliateStatus]);

    useEffect(() => {
        if (typeof document === 'undefined') 
            return;

        const { body, documentElement } = document;
        const previousBodyOverflow = body.style.overflow;
        const previousHtmlOverflow = documentElement.style.overflow;

        if (isOpen) {
            body.style.overflow = 'hidden';
            documentElement.style.overflow = 'hidden';
        }

        return () => {
            body.style.overflow = previousBodyOverflow;
            documentElement.style.overflow = previousHtmlOverflow;
        };
    }, [isOpen]);

    const handleConfirm = () => {
        setIsOpen(false);
        if (typeof window !== 'undefined') {
            window.sessionStorage.setItem(AFFILIATE_MODAL_CLOSED, 'true');
        }
        dispatch(setAffiliateModalClosed(true));
        router.push(ROUTE_PATHS.AFFILIATE);
    };

    const handleCancel = () => {
        setIsOpen(false);
        if (typeof window !== 'undefined') {
            window.sessionStorage.setItem(AFFILIATE_MODAL_CLOSED, 'true');
        }
        dispatch(setAffiliateModalClosed(true));
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 z-[120] bg-black/40 backdrop-blur-[2px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={handleCancel}
                    />

                    <motion.div
                        className="fixed inset-0 z-[130] flex items-center justify-center p-4"
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 15 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                    >
                        <div
                            className="bg-white rounded-[16px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] max-w-[440px] w-full flex flex-col items-center relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-full py-4 bg-[#FFF8F5] relative flex items-center justify-center overflow-hidden border-b border-[#FFF1EB]">
                                <Image
                                    src={appImages.logoMebiFarm}
                                    alt="Mebi Farm"
                                    width={80}
                                    height={80}
                                    className="object-contain"
                                />
                            </div>

                            <div className="p-4 flex flex-col items-center text-center gap-3">
                                <h3 className="text-xl font-bold text-[#0A0A0A]">
                                    Sẵn sàng nhận hoa hồng cùng Mebi Farm
                                </h3>
                                <p className="text-base text-[#525252]">
                                    Truy cập Trang Cộng tác viên ngay để chia sẻ sản phẩm, theo dõi thu nhập và mua hàng với mức giá ưu đãi dành riêng cho Cộng tác viên.
                                </p>
                            </div>

                            <div className="w-full flex gap-3 px-6 py-4">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="flex-1 py-3 border border-[#E5E5E5] hover:bg-gray-50 text-[#0A0A0A] font-semibold rounded-md transition-all duration-200 text-sm active:scale-95"
                                >
                                    Để sau
                                </button>
                                <button
                                    type="button"
                                    onClick={handleConfirm}
                                    className="flex-1 py-3 bg-[#EB5E25] hover:bg-[#d4521f] text-white font-semibold rounded-md transition-all duration-200 text-sm shadow-md shadow-[#EB5E25]/15 active:scale-95"
                                >
                                    Truy cập ngay
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
