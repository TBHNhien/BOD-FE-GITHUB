"use client";

import { TAB_CONFIG_RECURRING } from "@/constants/appInfo";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

export type TabKey = (typeof TAB_CONFIG_RECURRING)[number]["key"];

interface Props {
    activeTab: TabKey;
    onChange: (tab: TabKey) => void;
    counts?: Partial<Record<TabKey, number>>;
}

export default function RecurringOrderListTab(props: Props) {
    const {
        activeTab,
        onChange,
        counts,
    } = props;
    const [mounted, setMounted] = useState(false);
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const [indicatorStyle, setIndicatorStyle] = useState({
        left: 0,
        width: 0,
    });

    const containerRef = useRef<HTMLDivElement | null>(null);
    const tabRefs = useRef<Partial<Record<TabKey, HTMLButtonElement | null>>>({});

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const checkScreen = () => {
            setIsLargeScreen(window.innerWidth >= 1280);
        };

        checkScreen();
        window.addEventListener("resize", checkScreen);
        return () => window.removeEventListener("resize", checkScreen);
    }, []);

    useEffect(() => {
        if (!mounted || !isLargeScreen) 
            return;

        const updateIndicator = () => {
            const activeEl = tabRefs.current[activeTab];
            const containerEl = containerRef.current;

            if (!activeEl || !containerEl) 
                return;

            const activeRect = activeEl.getBoundingClientRect();
            const containerRect = containerEl.getBoundingClientRect();

            setIndicatorStyle({
                left: activeRect.left - containerRect.left,
                width: activeRect.width,
            });
        };

        updateIndicator();
        window.addEventListener("resize", updateIndicator);
        return () => window.removeEventListener("resize", updateIndicator);
    }, [activeTab, isLargeScreen, mounted]);

    const renderCount = (count?: number, isActive?: boolean) => {
        if (typeof count !== "number" || count <= 0) 
            return null;
        return (
            <span
                className={`min-w-6 h-6 px-1.5 rounded-full text-xs font-bold leading-none shrink-0 flex items-center justify-center transition-colors duration-300 ${
                    isActive ? "bg-[#F97316] text-white" : "bg-[#E5E5E5] text-[#525252]"
                }`}
            >
                {count}
            </span>
        );
    };

    const renderDesktopTab = (tab: (typeof TAB_CONFIG_RECURRING)[number]) => {
        const isActive = activeTab === tab.key;
        const count = counts?.[tab.key];

        return (
            <button
                key={tab.key}
                ref={(el) => {
                    tabRefs.current[tab.key] = el;
                }}
                type="button"
                onClick={() => onChange(tab.key)}
                className={`relative z-10 flex-1 h-[36px] px-4 rounded-[10px] flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-[#0A0A0A]" : "text-[#262626]"
                }`}
            >
                <span>{tab.label}</span>
                {renderCount(count, isActive)}
            </button>
        );
    };

    const renderSwipeTab = (tab: (typeof TAB_CONFIG_RECURRING)[number]) => {
        const isActive = activeTab === tab.key;
        const count = counts?.[tab.key];

        return (
            <button
                key={tab.key}
                type="button"
                onClick={() => onChange(tab.key)}
                className={`h-[36px] px-4 rounded-[10px] flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-300 ${
                    isActive ? "bg-white border border-[#E5E5E5] shadow-sm text-[#0A0A0A]" : "bg-transparent text-[#262626]"
                }`}
            >
                <span>{tab.label}</span>
                {renderCount(count, isActive)}
            </button>
        );
    };

    if (!mounted) 
        return null;

    const shouldUseSwiper = !isLargeScreen;

    return (
        <div className="w-full min-w-0 overflow-hidden rounded-[12px] bg-[#F5F5F5] p-1">
            {shouldUseSwiper ? (
                <div className="w-full min-w-0 overflow-hidden">
                    <Swiper
                        slidesPerView="auto"
                        spaceBetween={8}
                        className="w-full !overflow-visible"
                    >
                        {TAB_CONFIG_RECURRING.map((tab) => (
                            <SwiperSlide key={tab.key} className="!w-auto">
                                {renderSwipeTab(tab)}
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            ) : (
                <div
                    ref={containerRef}
                    className="relative flex w-full min-w-0 gap-2"
                >
                <div
                    className="absolute top-0 h-[36px] rounded-[10px] border border-[#E5E5E5] bg-white shadow-sm transition-all duration-300 ease-in-out"
                    style={{
                        left: indicatorStyle.left,
                        width: indicatorStyle.width,
                    }}
                />
                    {TAB_CONFIG_RECURRING.map(renderDesktopTab)}
                </div>
            )}
        </div>
    );
}