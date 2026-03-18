"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { appImages } from "@/constants/appInfo";
import { useLocale, useTranslations } from "next-intl";
import { useCookies } from 'next-client-cookies';
import { LOCALE_COOKIE } from "@/constants/cookies";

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
        { href: "/nutrition", label: t('nutrition') },
        { href: "/contact", label: t('contact') },
        { href: "/distributor", label: t('distributor') },
        { href: "/partner", label: t('partner') },
        { href: "/news", label: t('news') },
        { href: "/career", label: t('recruitment') },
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
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    >
                        <div className="w-full h-full sm:w-[400px] sm:max-w-[400px] bg-white flex flex-col sm:ml-auto">
                            <div className="py-3 px-4 border-b border-gray-200 flex flex-row items-center justify-center shrink-0 relative">
                                <button onClick={() => onOpenChange(false)} className="absolute left-4">
                                    <Image src={appImages.chevronRight} alt="back" width={20} height={20} className="rotate-180" />
                                </button>
                                <h2 className="text-lg font-semibold text-black">Menu</h2>
                            </div>

                            <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
                                <nav className="flex flex-col gap-1">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => onOpenChange(false)}
                                            className="py-3 px-4 rounded-lg text-[#EB5E25] font-medium text-base hover:bg-[#EB5E25] hover:text-white transition-all duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </nav>
                            </div>

                            <div className="p-4 border-t border-gray-200">
                                <div className="flex items-center justify-between pr-0">
                                    <span className="text-sm font-medium text-[#0A0A0A]">Ngôn ngữ:</span>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => onChangeLanguage("vi")}
                                            className={`px-3 py-1.5 rounded-[8px] text-sm font-medium transition ${lang === "vi"
                                                ? "bg-[#EB5E25] text-white"
                                                : "bg-gray-100 text-gray-500 hover:bg-[#EB5E25]/10"
                                                }`}
                                        >
                                            VI
                                        </button>
                                        <button
                                            onClick={() => onChangeLanguage("en")}
                                            className={`px-3 py-1.5 rounded-[8px] text-sm font-medium transition ${lang === "en"
                                                ? "bg-[#EB5E25] text-white"
                                                : "bg-gray-100 text-gray-500 hover:bg-[#EB5E25]/10"
                                                }`}
                                        >
                                            EN
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}