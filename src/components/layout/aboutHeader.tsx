'use client';

import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCookies } from 'next-client-cookies';
import { LOCALE_COOKIE } from "@/constants/cookies";
import { useLocale, useTranslations } from "next-intl";
import AboutHeaderSidebar from "../about/AboutHeaderSidebar";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { scrollToId } from "@/lib/utils";

export default function AboutHeader() {
    const cookie = useCookies()
    const locale = useLocale();
    const t = useTranslations("header")
    const [lang, setLang] = useState<"vi" | "en">(locale as "vi" | "en");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);
    const router = useRouter();
    const pathname = usePathname();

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

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY;
            if (currentY < 0) {
                lastScrollY.current = 0;
                return;
            }
            if (currentY < 10) {
                setIsVisible(true);
                lastScrollY.current = currentY;
                return;
            }
            const diff = currentY - lastScrollY.current;
            if (diff > 5) {
                setIsVisible(false);
            } else if (diff < -5) {
                setIsVisible(true);
            }
            lastScrollY.current = currentY;
        };
    
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleClickDirect = () => {
        const nativeMessage = {
            type: "NAVIGATE_NATIVE",
            target: "home",
            source: "about_header_shop_cta",
        };
        try {
            const payload = JSON.stringify(nativeMessage);
            if ((window as any).FlutterChannel?.postMessage) {
                (window as any).FlutterChannel.postMessage(payload);
                return;
            }
            if ((window as any).webkit?.messageHandlers?.mebiApp?.postMessage) {
                (window as any).webkit.messageHandlers.mebiApp.postMessage(nativeMessage);
                return;
            }
        } catch (error) {
            console.error("Native bridge error:", error);
        }
        router.push("/product-list");
    };

    const handleNavClick = (id: string) => {
        const isAboutPage = pathname.includes('/about');
    
        if (isAboutPage) {
            scrollToId(id);
        } else {
            router.push(`/about?section=${id}`); 
        }
    };
    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-[#E5E5E5] 
                lg:hidden flex items-center justify-between px-4 py-3 bg-white h-[64px]
                transition-transform duration-700 ease-in-out 
                ${isVisible ? 'translate-y-0' : '-translate-y-full'}`
            }>
                <Link href="#banner-hero" onClick={(e) => {e.preventDefault(); handleNavClick('banner-hero');}} className="flex items-center gap-1">
                    <Image
                        src={appImages.logoMebiFarm}
                        alt="Mebi Farm"
                        width={45}
                        height={45}
                        priority
                    />
                </Link>
                <div className="flex items-center gap-4">
                    <Button
                        onClick={handleClickDirect}
                        className="inline-flex h-[36px] items-center justify-center gap-2 rounded-md border border-[#EB5E25] bg-white px-4 py-2 text-[#EB5E25] shadow-sm transition hover:bg-[#EB5E25]/10"
                    >
                        <span className="leading-none w-26 text-[13px] font-medium">{t('cart')}</span>
                        <Image
                            src={appImages.iconShopping}
                            alt="cart"
                            width={16}
                            height={16}
                        />
                    </Button>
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

            <header className={`fixed top-0 left-0 right-0 z-50 hidden lg:flex w-full 
                border-b border-[#E5E5E5] items-center justify-center py-4 px-8 
                overflow-x-hidden bg-white h-[100px]
                transition-transform duration-700 ease-in-out 
                ${isVisible ? 'translate-y-0' : '-translate-y-full'}`
            }>
                <div className="w-full max-w-[1100px] 3xl:max-w-[1400px] max-h-[64px] relative flex items-center">

                    {/* == nav left == */}
                    <div className="w-[45%]">
                        <nav className="flex items-center gap-4 xl:gap-8 justify-end">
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
                            <Link
                                href="#quy-mo-trang-trai"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick('quy-mo-trang-trai');
                                }}
                                className="py-2 px-4 rounded-[8px] text-[#EB5E25] font-bold text-[14px] transition-all duration-200 
                                    border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                >
                                {t('green_farm')}
                            </Link>
                            <Link
                                href="#san-pham-trung-mebi-egg-5"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick('san-pham-trung-mebi-egg-5');
                                }}
                                className="py-2 px-4 rounded-[8px] text-[#EB5E25] font-bold text-[14px] transition-all duration-200 
                                    border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                >
                                {t('healthy_food')}
                            </Link>
                        </nav>
                    </div>

                    {/* == logo == */}
                    <div className="flex items-center justify-center px-10 xl:px-16">
                        <Link
                            href="#banner-hero"
                            onClick={(e) => {
                                e.preventDefault();
                                handleNavClick('banner-hero');
                            }}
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
                    
                    {/* == nav right == */}
                    <div className="w-[45%]">
                        <nav className="flex items-center gap-4 xl:gap-8 justify-start">
                            <Link
                                href="/media-news"
                                className="py-2 px-4 rounded-[8px] text-[#EB5E25] font-bold text-[14px] transition-all duration-200 
                                    border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                >
                                {t('news')}
                            </Link>
                            <Link
                                href="#partner-mebifarm"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick('partner-mebifarm');
                                }}
                                className="py-2 px-4 rounded-[8px] text-[#EB5E25] font-bold text-[14px] transition-all duration-200 
                                    border border-transparent hover:bg-[#FFF8F5] hover:text-[#FE7B2A] hover:border-[#FE7B2A]"
                                >
                                {t('contact')}
                            </Link>

                            <Link
                                href="/"
                                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#EB5E25] bg-white px-4 py-2 text-[#EB5E25] shadow-sm transition hover:bg-[#EB5E25]/10"
                            >
                                <span className="leading-[20px] text-[14px] font-bold">{t('cart')}</span>
                                <Image
                                    src={appImages.iconShopping}
                                    alt="cart"
                                    width={16}
                                    height={16}
                                />
                            </Link>
                        </nav>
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
