'use client';

import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCookies } from 'next-client-cookies';
import { LOCALE_COOKIE } from "@/constants/cookies";
import { useLocale, useTranslations } from "next-intl";
import AboutHeaderSidebar from "../about/AboutHeaderSidebar";

export default function AboutHeader() {
    const cookie = useCookies()
    const locale = useLocale();
    const t = useTranslations("header")
    const [lang, setLang] = useState<"vi" | "en">(locale as "vi" | "en");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
            <header className="w-full border-b border-[#E5E5E5] lg:hidden flex items-center justify-between px-4 py-3 bg-white h-[64px]">
                <Link href="/" className="flex items-center gap-1">
                    <Image
                        src={appImages.logoMebiFarm}
                        alt="Mebi Farm"
                        width={52}
                        height={48}
                        priority
                    />
                </Link>
                <div className="flex items-center gap-4">
                    <Link
                        href="/product-list/tat-ca"
                        className="inline-flex h-[36px] w-[160px] items-center justify-center gap-2 rounded-md border border-[#EB5E25] bg-white px-4 py-2 text-[#EB5E25] shadow-sm transition hover:bg-[#EB5E25]/10"
                    >
                        <span className="leading-none w-26 text-[13px] font-medium">{t('cart')}</span>
                        <Image
                            src={appImages.iconCart}
                            alt="cart"
                            width={16}
                            height={16}
                        />
                    </Link>
                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        className="w-[36px] h-[36px] flex items-center justify-center rounded-[8px] border border-[#EB5E25]"
                    >
                        <Image
                            src={appImages.iconMenu}
                            alt="cart"
                            width={16}
                            height={16}
                        />
                    </button>
                </div>
            </header>

            <header className="hidden lg:flex w-full border-b border-[#E5E5E5] items-center justify-center py-4 px-8 overflow-x-hidden bg-white h-[100px]">
                <div className="w-full max-w-[1440px] max-h-[64px] relative flex items-center gap-12">

                    <div className="w-[45%] gap-2">
                        <nav className="flex hover:opacity-85 items-center justify-end gap-12 text-[#EB5E25] font-medium text-sm leading-5">
                            <div className="relative w-[69px] h-[32px] border border-[#DEE4ED] rounded-[8px] flex items-center overflow-hidden">
                                <div
                                    className={`absolute top-0 left-0 h-full w-1/2 bg-[#EB5E25] transition-all duration-300 ${lang === "vi"
                                        ? "clip-vi"
                                        : "translate-x-full clip-en"
                                        }`}
                                />
                                <button
                                    onClick={() => onChangeLanguage("vi")}
                                    className={`flex-1 text-base font-bold z-10 ${lang === "vi" ? "text-white" : "text-gray-500"
                                        }`}
                                >
                                    VI
                                </button>
                                <button
                                    onClick={() => onChangeLanguage("en")}
                                    className={`flex-1 text-base font-bold z-10 ${lang === "en" ? "text-white" : "text-gray-500"
                                        }`}
                                >
                                    EN
                                </button>
                            </div>
                            <Link href="/about">{t('green_farm')}</Link>
                            <Link href="/food">{t('healthy_food')}</Link>
                            <Link href="/nutrition">{t('nutrition')}</Link>
                            <Link href="/contact">{t('contact')}</Link>
                        </nav>
                    </div>
                    <div className=" flex items-center justify-center px-8">
                        <Link
                            href="/"
                            className=""
                        >
                            <Image
                                src={appImages.logoMebiFarm}
                                alt="Mebi Farm"
                                width={70}
                                height={70}
                                priority
                            />
                        </Link>
                    </div>
                    <div className="w-[45%] gap-2 flex items-center justify-between">
                        <nav className="flex items-center hover:opacity-85 gap-12 text-[#EB5E25] font-medium text-sm leading-[20px]">
                            <Link href="/distributor">{t('distributor')}</Link>
                            <Link href="/partner">{t('partner')}</Link>
                            <Link href="/news">{t('news')}</Link>
                            <Link href="/career">{t('recruitment')}</Link>
                        </nav>
                        <Link
                            href="/product-list/tat-ca"
                            className="inline-flex h-[36px] w-[160px] items-center justify-center gap-2 rounded-md border border-[#EB5E25] bg-white px-4 py-2 text-[#EB5E25] shadow-sm transition hover:bg-[#EB5E25]/10"
                        >
                            <span className="leading-none w-26 text-[13px] font-medium">{t('cart')}</span>
                            <Image
                                src={appImages.iconCart}
                                alt="cart"
                                width={16}
                                height={16}
                            />
                        </Link>
                    </div>
                </div>
            </header>

            <AboutHeaderSidebar
                open={mobileMenuOpen}
                onOpenChange={setMobileMenuOpen}
            />
        </>
    )
}
