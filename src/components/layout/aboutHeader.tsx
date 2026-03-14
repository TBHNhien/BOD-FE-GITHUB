'use client';

import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCookies } from 'next-client-cookies';
import { LOCALE_COOKIE } from "@/constants/cookies";
import { useTranslations } from "next-intl";

export default function AboutHeader() {
    const cookie = useCookies()
    const locale = cookie.get(LOCALE_COOKIE) ?? 'vi'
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
    return (
        <>
            <header className="w-full border-b border-[#E5E5E5] flex items-center justify-center py-4 overflow-x-hidden bg-white h-[100px]">
                <div className="w-full max-w-[1280px] h-full relative flex items-center gap-8">
                    <div className="w-[45%]">
                        <nav className="flex hover:opacity-85 items-center justify-end gap-6 text-[#EB5E25] font-bold text-lg">
                            <Link href="/about">{t('green_farm')}</Link>
                            <Link href="/food">{t('healthy_food')}</Link>
                            <Link href="/nutrition">{t('nutrition')}</Link>
                            <Link href="/contact">{t('contact')}</Link>
                        </nav>
                    </div>
                    <div className="w-[10%] flex items-center justify-center">
                        <Link
                            href="/"
                            className=""
                        >
                            <Image
                                src={appImages.logoMebiFarm}
                                alt="Mebi Farm"
                                width={64}
                                height={64}
                                priority
                            />
                        </Link>
                    </div>
                    <div className="w-[45%]">
                        <nav className="flex items-center hover:opacity-85 justify-start gap-6 text-[#EB5E25] font-bold text-lg">
                            <Link href="/distributor">{t('distributor')}</Link>
                            <Link href="/partner">{t('partner')}</Link>
                            <Link href="/news">{t('news')}</Link>
                            <Link href="/career">{t('recruitment')}</Link>
                            <div className="relative w-[69px] h-[32px] border border-[#DEE4ED] rounded-[8px] flex items-center overflow-hidden">
                                <div
                                    className={`absolute top-0 left-0 h-full w-1/2 bg-[#EB5E25] transition-all duration-300 ${
                                        lang === "vi"
                                            ? "clip-vi"
                                            : "translate-x-full clip-en"
                                        }`}
                                />
                                <button
                                    onClick={() => onChangeLanguage("vi")}
                                    className={`flex-1 text-base font-bold z-10 ${
                                        lang === "vi" ? "text-white" : "text-gray-500"
                                    }`}
                                >
                                    VI
                                </button>
                                <button
                                    onClick={() => onChangeLanguage("en")}
                                    className={`flex-1 text-base font-bold z-10 ${
                                        lang === "en" ? "text-white" : "text-gray-500"
                                    }`}
                                >
                                    EN
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    )
}
