"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useCookies } from 'next-client-cookies';
import { LOCALE_COOKIE } from "@/constants/cookies";
import { X } from "lucide-react";
import { scrollToId } from "@/lib/utils";

interface AboutHeaderSidebarProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function AboutHeaderSidebar({ open, onOpenChange }: AboutHeaderSidebarProps) {
    const cookie = useCookies()
    const locale = useLocale();
    const t = useTranslations("header")
    const [lang, setLang] = useState<"vi" | "en">(locale as "vi" | "en");

    const onChangeLanguage = (newLang: "vi" | "en") => {
        if (newLang === lang)
            return;
        setLang(newLang);
        cookie.set(LOCALE_COOKIE, newLang);
        const pathname = window.location.pathname;
        const segments = pathname.split("/").filter(Boolean);
        if (segments[0] === "vi" || segments[0] === "en") {
            segments[0] = newLang;
        } else {
            segments.unshift(newLang);
        }
        const newPath = "/" + segments.join("/");
        window.location.href = newPath;
    };

    const navLinks = [
        { href: "/about", label: t('green_farm') },
        { href: "/food", label: t('healthy_food') },
        { href: "/news", label: t('news') },
        { href: "/contact", label: t('contact') },
        // { href: "/nutrition", label: t('nutrition') },
        // { href: "/distributor", label: t('distributor') },
        // { href: "/partner", label: t('partner') },
        // { href: "/career", label: t('recruitment') },
    ];

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/40 z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => onOpenChange(false)}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", damping: 25, stiffness: 300 }}
                    >
                        <div className="w-full h-full bg-white flex flex-col sm:ml-auto">
                            <div className="py-3 px-4 border-b border-gray-200 flex flex-row items-center justify-center shrink-0 relative">
                                <button onClick={() => onOpenChange(false)} className="absolute left-4">
                                    <X size={20} className="text-[#0F172A]" />
                                </button>
                                <h2 className="text-lg font-semibold text-black">Menu</h2>
                            </div>

                            <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
                                <nav className="flex flex-col gap-1">
                                    <button
                                        onClick={() => {scrollToId('quy-mo-trang-trai'); onOpenChange(false); }}
                                        className="text-left items-start py-2 px-4 rounded-[8px] text-[#EB5E25] font-medium text-[14px] transition-all duration-200 
                                        border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                    >
                                        {t('green_farm')}
                                    </button>
                                    <button
                                        onClick={() => {scrollToId('san-pham-trung-mebi-egg-5'); onOpenChange(false); }}
                                        className="text-left py-2 px-4 rounded-[8px] text-[#EB5E25] font-medium text-[14px] transition-all duration-200 
                                        border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                    >
                                        {t('healthy_food')}
                                    </button>
                                    <Link
                                        href="/media-news"
                                        className="py-2 px-4 rounded-[8px] text-[#EB5E25] font-medium text-[14px] transition-all duration-200 
                                            border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                        >
                                        {t('news')}
                                    </Link>
                                    <button
                                        onClick={() => {scrollToId('partner-mebifarm'); onOpenChange(false); }}
                                        className="text-left py-2 px-4 rounded-[8px] text-[#EB5E25] font-medium text-[14px] transition-all duration-200 
                                            border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                        >
                                        {t('contact')}
                                    </button>

                                    <div className="my-2 border-t border-gray-100" />
                                    <div className="py-2 px-4 flex items-center justify-between">
                                        <span className="text-sm font-medium text-[#EB5E25]">{t('language')}</span>
                                        <div className="relative w-[69px] h-[32px] border border-[#DEE4ED] rounded-[8px] flex items-center overflow-hidden">
                                            <div
                                                className={`absolute top-0 left-0 h-full w-1/2 bg-[#EB5E25] transition-all duration-300 ${lang === "vi"
                                                    ? "clip-vi"
                                                    : "translate-x-full clip-en"
                                                    }`}
                                            />
                                            <button
                                                onClick={() => onChangeLanguage("vi")}
                                                className={`flex-1 text-sm font-bold z-10 ${lang === "vi" ? "text-white" : "text-gray-500"
                                                    }`}
                                            >
                                                VI
                                            </button>
                                            <button
                                                onClick={() => onChangeLanguage("en")}
                                                className={`flex-1 text-sm font-bold z-10 ${lang === "en" ? "text-white" : "text-gray-500"
                                                    }`}
                                            >
                                                EN
                                            </button>
                                        </div>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}