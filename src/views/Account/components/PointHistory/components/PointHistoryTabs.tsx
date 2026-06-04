"use client";
import { TAB_POINT_HISTORY } from "@/constants/appInfo";
import { useEffect, useRef, useState } from "react";

export type TabKey = (typeof TAB_POINT_HISTORY)[number]["key"];

interface Props {
    activeTab: TabKey;
    onChange: (tab: TabKey) => void;
}

export default function PointHistoryTabs(props: Props) {
    const {
        activeTab,
        onChange,
    } = props;
    const [mounted, setMounted] = useState(false);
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
        if (!mounted) 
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
    }, [activeTab, mounted]);

    const renderTab = (tab: (typeof TAB_POINT_HISTORY)[number]) => {
        const isActive = activeTab === tab.key;

        return (
            <button
                key={tab.key}
                ref={(el) => {
                    tabRefs.current[tab.key] = el;
                }}
                type="button"
                onClick={() => onChange(tab.key)}
                className={`relative z-10 flex-1 h-[36px] px-2 md:px-4 rounded-[8px] flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors duration-300 text-[#0A0A0A]`}
            >
                <span>{tab.label}</span>
            </button>
        );
    };

    if (!mounted) 
        return null;

    return (
        <div className="w-full min-w-0 overflow-hidden rounded-lg bg-[#F5F5F5] p-1">
            <div
                ref={containerRef}
                className="relative flex w-full min-w-0"
            >
                <div
                    className="absolute top-0 h-[36px] rounded-[10px] border border-[#E5E5E5] bg-white shadow-sm transition-all duration-300 ease-in-out"
                    style={{
                        left: indicatorStyle.left,
                        width: indicatorStyle.width,
                    }}
                />
                {TAB_POINT_HISTORY.map(renderTab)}
            </div>
        </div>
    );
}